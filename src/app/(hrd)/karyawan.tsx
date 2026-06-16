import {
  Briefcase,
  Building2,
  Hash,
  Lock,
  Plus,
  RefreshCw,
  Search,
  User,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react-native";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import {
  getEmployeeDisplayName,
  getEmployeeDivisionLabel,
  getEmployeeJobTitleLabel,
  getEmployeeNikLabel,
  getEmployeePhotoUri,
  getEmployeeUsernameLabel,
} from "@/components/ui/employeeDataUtils";
import { PaginationControls } from "@/components/ui/PaginationControls";
import { RefreshableScrollView } from "@/components/ui/RefreshableScrollView";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { getUserInitials } from "@/components/ui/userAvatarUtils";
import {
  createEmployee,
  getEmployees,
  type CreatedEmployee,
} from "@/services/employeeService";
import { useAuthStore } from "@/store/authStore";
import { shadows } from "@/styles/shadows";

type EmployeeStatus = "Aktif" | "Cuti" | "Perlu Review";

type EmployeeItem = {
  id: string;
  initials: string;
  photoUri?: string | null;
  name: string;
  divisi: string;
  jabatan: string;
  nik: string;
  username: string;
  status: EmployeeStatus;
};

type EmployeeFormState = {
  namaLengkap: string;
  username: string;
  password: string;
  divisi: string;
  jabatan: string;
  nik: string;
};

type EmployeeFormErrors = Partial<Record<keyof EmployeeFormState, string>>;

const PAGE_SIZE = 10;

const EMPTY_FORM: EmployeeFormState = {
  namaLengkap: "",
  username: "",
  password: "",
  divisi: "",
  jabatan: "",
  nik: "",
};

function getStatusStyle(status: EmployeeStatus) {
  if (status === "Aktif") {
    return {
      backgroundColor: "rgba(39, 174, 96, 0.1)",
      color: "#17824A",
    };
  }

  if (status === "Cuti") {
    return {
      backgroundColor: "rgba(245, 166, 35, 0.14)",
      color: "#A66700",
    };
  }

  return {
    backgroundColor: "rgba(231, 76, 60, 0.1)",
    color: "#B23B32",
  };
}

function getStatusLabel(status?: string): EmployeeStatus {
  const normalizedStatus = String(status ?? "")
    .trim()
    .toUpperCase();

  if (normalizedStatus === "AKTIF" || normalizedStatus === "ACTIVE") {
    return "Aktif";
  }

  if (normalizedStatus === "CUTI") {
    return "Cuti";
  }

  return "Perlu Review";
}

function toEmployeeItem(employee: CreatedEmployee, index = 0): EmployeeItem {
  const name = getEmployeeDisplayName(employee);

  return {
    divisi: getEmployeeDivisionLabel(employee),
    id:
      employee.id ||
      employee.user?.id ||
      employee.nik ||
      employee.username ||
      `emp-${Date.now()}-${index}`,
    initials: getUserInitials(name),
    jabatan: getEmployeeJobTitleLabel(employee),
    name,
    nik: getEmployeeNikLabel(employee),
    photoUri: getEmployeePhotoUri(employee),
    status: getStatusLabel(employee.status ?? undefined),
    username: getEmployeeUsernameLabel(employee),
  };
}

function FormInput({
  autoCapitalize = "none",
  editable = true,
  error,
  icon: Icon,
  label,
  onChangeText,
  placeholder,
  secureTextEntry,
  value,
}: {
  autoCapitalize?: "characters" | "none" | "sentences" | "words";
  editable?: boolean;
  error?: string;
  icon: LucideIcon;
  label: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  value: string;
}) {
  return (
    <View className="mt-4">
      <Text className="mb-2 text-[13px] font-bold uppercase text-[#667899]">
        {label}
      </Text>
      <View
        className={`h-[54px] flex-row items-center rounded-[12px] border bg-white px-4 ${
          error ? "border-[#E74C3C]" : "border-[#E5E7EB]"
        }`}
      >
        <Icon color="#6B7280" size={21} strokeWidth={2.3} />
        <TextInput
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          className="ml-3 flex-1 text-[16px] font-medium text-[#1A1A2E]"
          editable={editable}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#8A94A6"
          secureTextEntry={secureTextEntry}
          value={value}
        />
      </View>
      {error ? (
        <Text className="mt-1 text-[12px] font-medium text-[#E74C3C]">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

function AddEmployeeModal({
  errors,
  form,
  isSubmitting,
  onChange,
  onClose,
  onSubmit,
  submitError,
  visible,
}: {
  errors: EmployeeFormErrors;
  form: EmployeeFormState;
  isSubmitting: boolean;
  onChange: (field: keyof EmployeeFormState, value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
  submitError?: string;
  visible: boolean;
}) {
  const isSubmitDisabled =
    isSubmitting ||
    Object.values(form).some((value) => value.trim().length === 0);

  return (
    <Modal
      animationType="slide"
      onRequestClose={() => {
        if (!isSubmitting) {
          onClose();
        }
      }}
      transparent
      visible={visible}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1 justify-end bg-black/25"
      >
        <View className="max-h-[90%] rounded-t-[24px] bg-[#F4F6FA] px-5 pb-8 pt-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-[22px] font-bold text-[#1A3C6E]">
                Tambah Karyawan
              </Text>
              <Text className="mt-1 text-[14px] font-medium text-[#5C667A]">
                Data yang ditambahkan untuk keperluan login user.
              </Text>
            </View>

            <Pressable
              accessibilityLabel="Tutup form tambah karyawan"
              accessibilityRole="button"
              className="h-11 w-11 items-center justify-center rounded-full bg-white"
              disabled={isSubmitting}
              onPress={onClose}
            >
              <X color="#1A3C6E" size={22} strokeWidth={2.5} />
            </Pressable>
          </View>

          <ScrollView
            className="mt-2"
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <FormInput
              autoCapitalize="words"
              editable={!isSubmitting}
              error={errors.namaLengkap}
              icon={User}
              label="Nama Lengkap"
              onChangeText={(value) => {
                onChange("namaLengkap", value);
              }}
              placeholder="contoh: Rina Aprilia"
              value={form.namaLengkap}
            />
            <FormInput
              editable={!isSubmitting}
              error={errors.username}
              icon={User}
              label="Username"
              onChangeText={(value) => {
                onChange("username", value);
              }}
              placeholder="contoh: rina.aprilia"
              value={form.username}
            />
            <FormInput
              editable={!isSubmitting}
              error={errors.password}
              icon={Lock}
              label="Password"
              onChangeText={(value) => {
                onChange("password", value);
              }}
              placeholder="Masukkan password awal"
              secureTextEntry
              value={form.password}
            />
            <FormInput
              editable={!isSubmitting}
              error={errors.divisi}
              icon={Building2}
              label="Divisi"
              onChangeText={(value) => {
                onChange("divisi", value);
              }}
              placeholder="contoh: Produksi - Line 1"
              value={form.divisi}
            />
            <FormInput
              editable={!isSubmitting}
              error={errors.jabatan}
              icon={Briefcase}
              label="Jabatan"
              onChangeText={(value) => {
                onChange("jabatan", value);
              }}
              placeholder="contoh: Operator"
              value={form.jabatan}
            />
            <FormInput
              editable={!isSubmitting}
              error={errors.nik}
              icon={Hash}
              label="NIK"
              onChangeText={(value) => {
                onChange("nik", value);
              }}
              placeholder="contoh: 202301099"
              value={form.nik}
            />

            <View className="mt-5 rounded-[16px] border border-[#D7E3FF] bg-[#F0F4FF] p-4">
              <Text className="text-[14px] font-bold text-[#1A3C6E]">
                Foto profil
              </Text>
              <Text className="mt-1 text-[13px] font-medium leading-5 text-[#5C667A]">
                Foto dapat ditambahkan setelah user login.
              </Text>
            </View>

            {submitError ? (
              <Text className="mt-4 text-center text-[13px] font-semibold text-[#E74C3C]">
                {submitError}
              </Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              className="mt-6 h-14 items-center justify-center rounded-[12px]"
              disabled={isSubmitDisabled}
              onPress={onSubmit}
              style={{
                backgroundColor: isSubmitDisabled ? "#C4C6D0" : "#1A3C6E",
              }}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-[16px] font-bold text-white">Simpan</Text>
              )}
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function EmployeeRow({
  item,
  showDivider,
}: {
  item: EmployeeItem;
  showDivider: boolean;
}) {
  const statusStyle = getStatusStyle(item.status);

  return (
    <View
      className="flex-row items-center px-4 py-4"
      style={showDivider ? styles.rowDivider : undefined}
    >
      <UserAvatar
        backgroundColor="#1A3C6E"
        imageUri={item.photoUri}
        initials={item.initials}
      />

      <View className="mx-4 flex-1">
        <Text className="text-[16px] font-bold text-[#1A1A2E]">
          {item.name}
        </Text>
        <Text className="mt-1 text-[14px] font-medium text-[#5C667A]">
          {item.divisi}
        </Text>
        <Text className="mt-1 text-[12px] font-bold uppercase text-[#8A94A6]">
          NIK {item.nik} - {item.jabatan}
        </Text>
      </View>

      <View
        className="items-center rounded-full px-3 py-2"
        style={{ backgroundColor: statusStyle.backgroundColor }}
      >
        <Text
          className="text-[12px] font-bold"
          style={{ color: statusStyle.color }}
        >
          {item.status}
        </Text>
      </View>
    </View>
  );
}

export default function HrdKaryawanScreen() {
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const profileVersion = useAuthStore((state) => state.profileVersion);
  const role = useAuthStore((state) => state.role);
  const [employees, setEmployees] = useState<EmployeeItem[]>([]);
  const [employeeTotal, setEmployeeTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(true);
  const [listError, setListError] = useState<string | undefined>();
  const [reloadKey, setReloadKey] = useState(0);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState<EmployeeFormState>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<EmployeeFormErrors>({});
  const [submitError, setSubmitError] = useState<string | undefined>();
  const [successMessage, setSuccessMessage] = useState<string | undefined>();

  const refreshEmployeeList = useCallback(() => {
    setReloadKey((currentKey) => currentKey + 1);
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
    if (!isHydrated || role !== "hrd") {
      return;
    }

    let isActive = true;

    async function fetchEmployees() {
      setIsLoadingEmployees(true);
      setListError(undefined);

      try {
        const response = await getEmployees({
          page,
          pageSize: PAGE_SIZE,
          search: searchQuery,
        });

        if (!isActive) {
          return;
        }

        setEmployees(response.employees.map(toEmployeeItem));
        setEmployeeTotal(response.total);
      } catch (error) {
        if (!isActive) {
          return;
        }

        setEmployees([]);
        setEmployeeTotal(0);
        setListError(
          error instanceof Error
            ? error.message
            : "Gagal mengambil data karyawan",
        );
      } finally {
        if (isActive) {
          setIsLoadingEmployees(false);
        }
      }
    }

    void fetchEmployees();

    return () => {
      isActive = false;
    };
  }, [isHydrated, page, profileVersion, reloadKey, role, searchQuery]);

  const handleChange = (field: keyof EmployeeFormState, value: string) => {
    setSubmitError(undefined);
    setSuccessMessage(undefined);
    setFormErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[field];

      return nextErrors;
    });
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  };

  const resetAddModal = () => {
    setIsAddModalVisible(false);
    setForm(EMPTY_FORM);
    setFormErrors({});
    setSubmitError(undefined);
  };

  const handleCloseModal = () => {
    if (isSubmitting) {
      return;
    }

    resetAddModal();
  };

  const validateForm = () => {
    const namaLengkap = form.namaLengkap.trim();
    const username = form.username.trim();
    const password = form.password.trim();
    const divisi = form.divisi.trim();
    const jabatan = form.jabatan.trim();
    const nik = form.nik.trim();
    const nextErrors: EmployeeFormErrors = {};

    if (!namaLengkap) {
      nextErrors.namaLengkap = "Nama lengkap wajib diisi";
    }

    if (!username) {
      nextErrors.username = "Username wajib diisi";
    }

    if (!password) {
      nextErrors.password = "Password wajib diisi";
    }

    if (!divisi) {
      nextErrors.divisi = "Divisi wajib diisi";
    }

    if (!jabatan) {
      nextErrors.jabatan = "Jabatan wajib diisi";
    }

    if (!nik) {
      nextErrors.nik = "NIK wajib diisi";
    }

    setFormErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return null;
    }

    return {
      divisi,
      jabatan,
      namaLengkap,
      nik,
      password,
      username,
    };
  };

  const handleSubmit = async () => {
    const validatedForm = validateForm();

    if (!validatedForm) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(undefined);
    setSuccessMessage(undefined);

    try {
      await createEmployee({
        divisiName: validatedForm.divisi,
        jabatanName: validatedForm.jabatan,
        namaLengkap: validatedForm.namaLengkap,
        nik: validatedForm.nik,
        password: validatedForm.password,
        username: validatedForm.username,
      });

      setSuccessMessage("Karyawan berhasil ditambahkan");
      resetAddModal();
      setSearchText("");
      setSearchQuery("");
      setPage(1);
      refreshEmployeeList();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Gagal menambahkan karyawan",
      );
      setForm((currentForm) => ({
        ...currentForm,
        password: "",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isHydrated && role !== "hrd") {
    return (
      <View className="flex-1 items-center justify-center bg-[#F4F6FA] px-6">
        <Text className="text-center text-[22px] font-bold text-[#1A3C6E]">
          Akses terbatas
        </Text>
        <Text className="mt-2 text-center text-[14px] font-medium leading-6 text-[#5C667A]">
          Halaman karyawan hanya dapat diakses oleh akun HRD.
        </Text>
      </View>
    );
  }

  return (
    <>
      <RefreshableScrollView
        className="flex-1 bg-[#F4F6FA]"
        contentContainerClassName="px-5 pb-32 pt-6"
        isRefreshing={isLoadingEmployees}
        onRefresh={refreshEmployeeList}
        showsVerticalScrollIndicator={false}
      >
        <View className="rounded-[16px] bg-[#1A3C6E] p-5" style={shadows.card}>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="mr-4 h-12 w-12 items-center justify-center rounded-full bg-white/15">
                <UsersRound color="#FFFFFF" size={24} strokeWidth={2.4} />
              </View>
              <View>
                <Text className="text-[14px] font-semibold text-white/80">
                  Database Karyawan
                </Text>
                <Text className="mt-1 text-[28px] font-bold text-white">
                  {employeeTotal.toLocaleString("id-ID")}
                </Text>
              </View>
            </View>

            <Pressable
              accessibilityRole="button"
              className="h-12 flex-row items-center rounded-[12px] bg-[#F5A623] px-4"
              onPress={() => {
                setIsAddModalVisible(true);
              }}
            >
              <Plus color="#3F3320" size={20} strokeWidth={2.6} />
              <Text className="ml-2 text-[14px] font-bold text-[#3F3320]">
                Tambah
              </Text>
            </Pressable>
          </View>
        </View>

        {successMessage ? (
          <View className="mt-4 rounded-[12px] border border-[#BFE8CF] bg-[#EAF8F0] px-4 py-3">
            <Text className="text-[14px] font-bold text-[#17824A]">
              {successMessage}
            </Text>
          </View>
        ) : null}

        <View className="mt-6 flex-row items-center rounded-[12px] border border-[#E5E7EB] bg-white px-4">
          <Search color="#6B7280" size={20} strokeWidth={2.4} />
          <TextInput
            className="h-12 flex-1 px-3 text-[15px] font-medium text-[#1A1A2E]"
            onChangeText={setSearchText}
            placeholder="Cari username, divisi, atau NIK"
            placeholderTextColor="#8A94A6"
            value={searchText}
          />
        </View>

        <View className="mt-6 rounded-[16px] bg-white" style={shadows.card}>
          <View className="px-5 py-5">
            <Text className="text-[20px] font-bold text-[#1A1A2E]">
              Daftar Karyawan
            </Text>
            <Text className="mt-1 text-[13px] font-bold text-[#5C667A]">
              {employeeTotal.toLocaleString("id-ID")} data
            </Text>
          </View>

          {isLoadingEmployees ? (
            <View className="items-center border-t border-[#E5E7EB] px-5 py-8">
              <ActivityIndicator color="#1A3C6E" />
              <Text className="mt-3 text-[14px] font-bold text-[#5C667A]">
                Memuat data karyawan...
              </Text>
            </View>
          ) : listError ? (
            <View className="items-center border-t border-[#E5E7EB] px-5 py-8">
              <Text className="text-center text-[14px] font-bold text-[#E74C3C]">
                {listError}
              </Text>
              <Pressable
                accessibilityRole="button"
                className="mt-4 h-11 flex-row items-center justify-center rounded-[12px] bg-[#D7E3FF] px-4"
                onPress={refreshEmployeeList}
              >
                <RefreshCw color="#1A3C6E" size={18} strokeWidth={2.5} />
                <Text className="ml-2 text-[14px] font-bold text-[#1A3C6E]">
                  Muat ulang
                </Text>
              </Pressable>
            </View>
          ) : employees.length > 0 ? (
            employees.map((item, index) => (
              <EmployeeRow item={item} key={item.id} showDivider={index > 0} />
            ))
          ) : (
            <View className="border-t border-[#E5E7EB] px-5 py-8">
              <Text className="text-center text-[14px] font-bold text-[#5C667A]">
                Belum ada data karyawan dari database.
              </Text>
            </View>
          )}
        </View>

        <PaginationControls
          onPageChange={(nextPage) => {
            setSuccessMessage(undefined);
            setPage(nextPage);
          }}
          page={page}
          pageSize={PAGE_SIZE}
          totalItems={employeeTotal}
        />
      </RefreshableScrollView>

      <AddEmployeeModal
        errors={formErrors}
        form={form}
        isSubmitting={isSubmitting}
        onChange={handleChange}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        submitError={submitError}
        visible={isAddModalVisible}
      />
    </>
  );
}

const styles = StyleSheet.create({
  rowDivider: {
    borderTopColor: "#E5E7EB",
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
