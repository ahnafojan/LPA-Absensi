import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CircleCheck,
  CircleX,
  ClipboardList,
  Clock,
  Search,
  type LucideIcon,
} from "lucide-react-native";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import {
  getEmployeeDisplayName,
  getEmployeeDivisionLabel,
  getEmployeeNikLabel,
} from "@/components/ui/employeeDataUtils";
import { FilterButton } from "@/components/ui/FilterButton";
import { FilterSheet, type FilterSection } from "@/components/ui/FilterSheet";
import { PaginationControls } from "@/components/ui/PaginationControls";
import { RefreshableScrollView } from "@/components/ui/RefreshableScrollView";
import {
  approveIzin,
  getHrdIzin,
  getHrdIzinSummary,
  rejectIzin,
  type HrdIzinItem,
  type HrdIzinSummary,
  type StatusIzin,
} from "@/services/izinService";
import { useAuthStore } from "@/store/authStore";
import { shadows } from "@/styles/shadows";

const PAGE_SIZE = 10;

type StatusFilter = "semua" | StatusIzin;

const STATUS_OPTIONS: Array<{ label: string; value: StatusFilter }> = [
  { label: "Semua Status", value: "semua" },
  { label: "Menunggu", value: "menunggu" },
  { label: "Disetujui", value: "disetujui" },
  { label: "Ditolak", value: "ditolak" },
];

type SummaryCardData = {
  color: string;
  icon: LucideIcon;
  label: string;
  value: number;
};

function getStatusLabel(status: StatusIzin) {
  if (status === "disetujui") {
    return "Disetujui";
  }

  if (status === "ditolak") {
    return "Ditolak";
  }

  return "Menunggu";
}

function getStatusStyle(status: StatusIzin) {
  if (status === "disetujui") {
    return {
      backgroundColor: "rgba(39, 174, 96, 0.1)",
      color: "#17824A",
    };
  }

  if (status === "ditolak") {
    return {
      backgroundColor: "rgba(231, 76, 60, 0.1)",
      color: "#B23B32",
    };
  }

  return {
    backgroundColor: "rgba(245, 166, 35, 0.14)",
    color: "#A66700",
  };
}

function formatDateLabel(value?: string | null) {
  if (!value) {
    return "-";
  }

  const dateOnly = value.slice(0, 10);
  const [year, month, day] = dateOnly.split("-").map(Number);
  const date =
    Number.isFinite(year) && Number.isFinite(month) && Number.isFinite(day)
      ? new Date(year, month - 1, day)
      : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatDateRange(item: HrdIzinItem) {
  if (item.tanggalSelesai && item.tanggalSelesai !== item.tanggalMulai) {
    return `${formatDateLabel(item.tanggalMulai)} - ${formatDateLabel(
      item.tanggalSelesai,
    )}`;
  }

  return formatDateLabel(item.tanggalMulai);
}

function SummaryCard({ color, icon: Icon, label, value }: SummaryCardData) {
  return (
    <View
      className="mb-4 w-[48%] rounded-[16px] bg-white p-5"
      style={shadows.card}
    >
      <Icon color={color} size={24} strokeWidth={2.4} />
      <Text className="mt-4 text-[14px] font-semibold text-[#5C667A]">
        {label}
      </Text>
      <Text className="mt-1 text-[28px] font-bold text-[#1A1A2E]">
        {value}
      </Text>
    </View>
  );
}

function RequestCard({
  disabled,
  item,
  onApprove,
  onReject,
}: {
  disabled: boolean;
  item: HrdIzinItem;
  onApprove: (item: HrdIzinItem) => void;
  onReject: (item: HrdIzinItem) => void;
}) {
  const isPending = item.status === "menunggu";
  const statusStyle = getStatusStyle(item.status);
  const employeeName = getEmployeeDisplayName(item.employee);
  const employeeDivision = getEmployeeDivisionLabel(item.employee);
  const employeeNik = getEmployeeNikLabel(item.employee);

  return (
    <View className="rounded-[16px] bg-white p-5" style={shadows.card}>
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-4">
          <Text className="text-[17px] font-bold text-[#1A1A2E]">
            {employeeName}
          </Text>
          <Text className="mt-1 text-[14px] font-medium text-[#5C667A]">
            {employeeDivision}
          </Text>
          <Text className="mt-1 text-[12px] font-bold uppercase text-[#8A94A6]">
            NIK {employeeNik}
          </Text>
        </View>

        <View
          className="rounded-full px-3 py-2"
          style={{ backgroundColor: statusStyle.backgroundColor }}
        >
          <Text
            className="text-[12px] font-bold"
            style={{ color: statusStyle.color }}
          >
            {getStatusLabel(item.status)}
          </Text>
        </View>
      </View>

      <View className="mt-5 flex-row items-center">
        <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-[#D7E3FF]">
          <ClipboardList color="#1A3C6E" size={20} strokeWidth={2.4} />
        </View>
        <View className="flex-1">
          <Text className="text-[14px] font-bold text-[#1A1A2E]">
            {item.label}
          </Text>
          <Text className="mt-0.5 text-[13px] font-medium text-[#5C667A]">
            {formatDateRange(item)}
          </Text>
          {item.keterangan ? (
            <Text className="mt-2 text-[13px] font-medium leading-5 text-[#5C667A]">
              {item.keterangan}
            </Text>
          ) : null}
        </View>
      </View>

      {isPending ? (
        <View className="mt-5 flex-row">
          <Pressable
            accessibilityRole="button"
            className="mr-3 h-12 flex-1 items-center justify-center rounded-[12px] bg-[#1A3C6E]"
            disabled={disabled}
            onPress={() => {
              onApprove(item);
            }}
            style={disabled ? styles.disabledAction : undefined}
          >
            {disabled ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="text-[14px] font-bold text-white">Setujui</Text>
            )}
          </Pressable>
          <Pressable
            accessibilityRole="button"
            className="h-12 flex-1 items-center justify-center rounded-[12px] border border-[#E74C3C] bg-white"
            disabled={disabled}
            onPress={() => {
              onReject(item);
            }}
            style={disabled ? styles.disabledAction : undefined}
          >
            <Text className="text-[14px] font-bold text-[#E74C3C]">
              Tolak
            </Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

function RejectModal({
  errorMessage,
  isSubmitting,
  onCancel,
  onChangeReason,
  onConfirm,
  reason,
  target,
}: {
  errorMessage?: string;
  isSubmitting: boolean;
  onCancel: () => void;
  onChangeReason: (value: string) => void;
  onConfirm: () => void;
  reason: string;
  target: HrdIzinItem | null;
}) {
  return (
    <Modal animationType="slide" transparent visible={Boolean(target)}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.modalBackdrop}
      >
        <View style={styles.rejectSheet}>
          <Text style={styles.rejectTitle}>Tolak Pengajuan</Text>
          <Text style={styles.rejectDescription}>
            {target
              ? `Tambahkan alasan penolakan untuk ${getEmployeeDisplayName(target.employee)}.`
              : "Tambahkan alasan penolakan."}
          </Text>

          <TextInput
            editable={!isSubmitting}
            multiline
            onChangeText={onChangeReason}
            placeholder="Contoh: Dokumen pendukung belum lengkap"
            placeholderTextColor="#8A94A6"
            style={styles.rejectInput}
            textAlignVertical="top"
            value={reason}
          />

          {errorMessage ? (
            <Text style={styles.rejectError}>{errorMessage}</Text>
          ) : null}

          <View style={styles.rejectActions}>
            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={onCancel}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>Batal</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={onConfirm}
              style={[styles.rejectButton, isSubmitting && styles.disabledAction]}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.rejectButtonText}>Tolak</Text>
              )}
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export default function HrdIzinScreen() {
  const profileVersion = useAuthStore((state) => state.profileVersion);
  const [summary, setSummary] = useState<HrdIzinSummary | null>(null);
  const [requests, setRequests] = useState<HrdIzinItem[]>([]);
  const [requestTotal, setRequestTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("semua");
  const [searchText, setSearchText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [refreshKey, setRefreshKey] = useState(0);
  const [actionLoadingId, setActionLoadingId] = useState<string | undefined>();
  const [rejectTarget, setRejectTarget] = useState<HrdIzinItem | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectError, setRejectError] = useState<string | undefined>();

  const isRejectSubmitting =
    Boolean(rejectTarget) && actionLoadingId === rejectTarget?.id;

  const handleRefresh = useCallback(() => {
    setRefreshKey((currentKey) => currentKey + 1);
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setPage(1);
      setSearchQuery(searchText.trim());
    }, 350);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchText]);

  useEffect(() => {
    let isActive = true;

    async function fetchIzin() {
      setIsLoading(true);
      setErrorMessage(undefined);

      try {
        const [summaryResponse, listResponse] = await Promise.all([
          getHrdIzinSummary(),
          getHrdIzin({
            page,
            pageSize: PAGE_SIZE,
            search: searchQuery,
            status: statusFilter === "semua" ? undefined : statusFilter,
          }),
        ]);

        if (!isActive) {
          return;
        }

        setSummary(summaryResponse);
        setRequests(listResponse.items);
        setRequestTotal(listResponse.total);
      } catch (error) {
        if (!isActive) {
          return;
        }

        setSummary(null);
        setRequests([]);
        setRequestTotal(0);
        setErrorMessage(
          error instanceof Error ? error.message : "Gagal mengambil data izin",
        );
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void fetchIzin();

    return () => {
      isActive = false;
    };
  }, [page, profileVersion, refreshKey, searchQuery, statusFilter]);

  const summaryItems = useMemo<SummaryCardData[]>(
    () => [
      {
        color: "#F5A623",
        icon: Clock,
        label: "Menunggu",
        value: summary?.menunggu ?? 0,
      },
      {
        color: "#27AE60",
        icon: CircleCheck,
        label: "Disetujui Bulan Ini",
        value: summary?.disetujuiBulanIni ?? 0,
      },
      {
        color: "#E74C3C",
        icon: CircleX,
        label: "Ditolak Bulan Ini",
        value: summary?.ditolakBulanIni ?? 0,
      },
      {
        color: "#1A3C6E",
        icon: ClipboardList,
        label: "Total Bulan Ini",
        value: summary?.totalBulanIni ?? 0,
      },
    ],
    [summary],
  );

  const activeFilterCount = statusFilter !== "semua" ? 1 : 0;
  const filterSections: FilterSection[] = [
    {
      title: "Status Pengajuan",
      options: STATUS_OPTIONS.map((option) => ({
        active: statusFilter === option.value,
        label: option.label,
        onPress: () => {
          setStatusFilter(option.value);
          setPage(1);
        },
      })),
    },
  ];

  const handleResetFilter = () => {
    setStatusFilter("semua");
    setPage(1);
  };

  const reloadFirstPage = () => {
    setPage(1);
    handleRefresh();
  };

  const handleApprove = (item: HrdIzinItem) => {
    Alert.alert(
      "Setujui izin",
      `Setujui pengajuan ${getEmployeeDisplayName(item.employee)}?`,
      [
        {
          style: "cancel",
          text: "Batal",
        },
        {
          onPress: async () => {
            setActionLoadingId(item.id);
            setErrorMessage(undefined);

            try {
              await approveIzin(item.id);
              reloadFirstPage();
            } catch (error) {
              setErrorMessage(
                error instanceof Error
                  ? error.message
                  : "Gagal menyetujui izin",
              );
            } finally {
              setActionLoadingId(undefined);
            }
          },
          text: "Setujui",
        },
      ],
    );
  };

  const handleOpenReject = (item: HrdIzinItem) => {
    setRejectTarget(item);
    setRejectReason("");
    setRejectError(undefined);
  };

  const handleCancelReject = () => {
    if (isRejectSubmitting) {
      return;
    }

    setRejectTarget(null);
    setRejectReason("");
    setRejectError(undefined);
  };

  const handleConfirmReject = async () => {
    if (!rejectTarget) {
      return;
    }

    const reason = rejectReason.trim();

    if (!reason) {
      setRejectError("Alasan penolakan wajib diisi.");
      return;
    }

    setActionLoadingId(rejectTarget.id);
    setRejectError(undefined);
    setErrorMessage(undefined);

    try {
      await rejectIzin(rejectTarget.id, reason);
      setRejectTarget(null);
      setRejectReason("");
      reloadFirstPage();
    } catch (error) {
      setRejectError(
        error instanceof Error ? error.message : "Gagal menolak izin",
      );
    } finally {
      setActionLoadingId(undefined);
    }
  };

  return (
    <>
      <RefreshableScrollView
        className="flex-1 bg-[#F4F6FA]"
        contentContainerClassName="px-5 pb-32 pt-6"
        isRefreshing={isLoading}
        onRefresh={handleRefresh}
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-[24px] font-bold text-[#1A3C6E]">
          Approval Izin
        </Text>
        <Text className="mt-1 text-[15px] font-medium text-[#5C667A]">
          Pantau dan validasi pengajuan karyawan.
        </Text>

        <View className="mt-6 flex-row flex-wrap justify-between">
          {summaryItems.map((item) => (
            <SummaryCard key={item.label} {...item} />
          ))}
        </View>

        <View className="mt-2 flex-row items-center rounded-[12px] border border-[#E5E7EB] bg-white px-4">
          <Search color="#6B7280" size={20} strokeWidth={2.4} />
          <TextInput
            className="h-12 flex-1 px-3 text-[15px] font-medium text-[#1A1A2E]"
            onChangeText={setSearchText}
            placeholder="Cari nama, NIK, divisi, atau tipe izin"
            placeholderTextColor="#8A94A6"
            value={searchText}
          />
        </View>

        <View className="mt-8">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-[20px] font-bold text-[#1A1A2E]">
                Pengajuan Izin
              </Text>
              <Text className="mt-1 text-[13px] font-bold text-[#5C667A]">
                {requestTotal} data
              </Text>
            </View>
            <FilterButton
              activeCount={activeFilterCount}
              onPress={() => {
                setIsFilterVisible(true);
              }}
            />
          </View>

          <View className="mt-4">
            {isLoading ? (
              <View className="items-center rounded-[16px] bg-white p-6">
                <ActivityIndicator color="#1A3C6E" />
                <Text className="mt-3 text-[14px] font-bold text-[#5C667A]">
                  Memuat pengajuan izin...
                </Text>
              </View>
            ) : errorMessage ? (
              <View className="rounded-[16px] bg-white p-6">
                <Text className="text-center text-[14px] font-bold text-[#E74C3C]">
                  {errorMessage}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  className="mt-4 h-11 items-center justify-center rounded-[12px] bg-[#D7E3FF]"
                  onPress={handleRefresh}
                >
                  <Text className="text-[14px] font-bold text-[#1A3C6E]">
                    Muat ulang
                  </Text>
                </Pressable>
              </View>
            ) : requests.length > 0 ? (
              requests.map((item, index) => (
                <View className={index === 0 ? "" : "mt-4"} key={item.id}>
                  <RequestCard
                    disabled={actionLoadingId === item.id}
                    item={item}
                    onApprove={handleApprove}
                    onReject={handleOpenReject}
                  />
                </View>
              ))
            ) : (
              <View className="rounded-[16px] bg-white p-6">
                <Text className="text-center text-[14px] font-bold text-[#5C667A]">
                  Tidak ada pengajuan izin sesuai filter.
                </Text>
              </View>
            )}

            <PaginationControls
              onPageChange={setPage}
              page={page}
              pageSize={PAGE_SIZE}
              totalItems={requestTotal}
            />
          </View>
        </View>
      </RefreshableScrollView>

      <FilterSheet
        description="Saring daftar pengajuan berdasarkan status approval."
        onApply={() => {
          setIsFilterVisible(false);
        }}
        onClose={() => {
          setIsFilterVisible(false);
        }}
        onReset={handleResetFilter}
        sections={filterSections}
        title="Filter Approval Izin"
        visible={isFilterVisible}
      />

      <RejectModal
        errorMessage={rejectError}
        isSubmitting={isRejectSubmitting}
        onCancel={handleCancelReject}
        onChangeReason={(value) => {
          setRejectReason(value);
          setRejectError(undefined);
        }}
        onConfirm={handleConfirmReject}
        reason={rejectReason}
        target={rejectTarget}
      />
    </>
  );
}

const styles = StyleSheet.create({
  cancelButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    height: 52,
    justifyContent: "center",
  },
  cancelText: {
    color: "#1A1A2E",
    fontSize: 15,
    fontWeight: "800",
  },
  disabledAction: {
    opacity: 0.65,
  },
  modalBackdrop: {
    backgroundColor: "rgba(26, 26, 46, 0.28)",
    flex: 1,
    justifyContent: "flex-end",
  },
  rejectActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 18,
  },
  rejectButton: {
    alignItems: "center",
    backgroundColor: "#E74C3C",
    borderRadius: 12,
    flex: 1,
    height: 52,
    justifyContent: "center",
  },
  rejectButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  rejectDescription: {
    color: "#5C667A",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 20,
    marginTop: 4,
  },
  rejectError: {
    color: "#E74C3C",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 10,
  },
  rejectInput: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: 1,
    color: "#1A1A2E",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 16,
    minHeight: 96,
    padding: 14,
  },
  rejectSheet: {
    backgroundColor: "#F4F6FA",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 28,
  },
  rejectTitle: {
    color: "#1A3C6E",
    fontSize: 22,
    fontWeight: "800",
  },
});
