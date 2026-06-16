import type { SubmitIzinPayload } from "@/services/izinService";
import { ClipboardList, FileText, X } from "lucide-react-native";
import type { ReactNode } from "react";
import { useState } from "react";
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

import { DatePickerField } from "@/components/ui/DatePickerField";
import type { TipeIzin } from "@/services/izinService";

type PengajuanIzinForm = {
  keterangan: string;
  tanggalMulai: Date | null;
  tanggalSelesai: Date | null;
  tipe: TipeIzin;
};

type PengajuanIzinModalProps = {
  onClose: () => void;
  onSubmit: (payload: SubmitIzinPayload) => void | Promise<void>;
  visible: boolean;
};

const TIPE_OPTIONS: Array<{
  label: string;
  tipe: TipeIzin;
}> = [
  { label: "Sakit", tipe: "sakit" },
  { label: "Cuti", tipe: "cuti" },
  { label: "Pribadi", tipe: "keperluan_pribadi" },
  { label: "Duka", tipe: "duka" },
  { label: "Lainnya", tipe: "lainnya" },
];

const EMPTY_FORM: PengajuanIzinForm = {
  keterangan: "",
  tanggalMulai: null,
  tanggalSelesai: null,
  tipe: "sakit",
};

export function PengajuanIzinModal({
  onClose,
  onSubmit,
  visible,
}: PengajuanIzinModalProps) {
  const [form, setForm] = useState<PengajuanIzinForm>(EMPTY_FORM);
  const [submitError, setSubmitError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const today = new Date();
  const isSubmitDisabled =
    isSubmitting ||
    !form.tanggalMulai ||
    !form.tanggalSelesai ||
    form.keterangan.trim().length === 0;

  const handleClose = () => {
    if (isSubmitting) {
      return;
    }

    setForm(EMPTY_FORM);
    setSubmitError(undefined);
    onClose();
  };

  const handleSubmit = async () => {
    if (!form.tanggalMulai || !form.tanggalSelesai) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(undefined);

    try {
      await onSubmit({
        tipe: form.tipe,
        tanggalMulai: formatApiDate(form.tanggalMulai),
        tanggalSelesai: formatApiDate(form.tanggalSelesai),
        keterangan: form.keterangan.trim(),
      });

      setForm(EMPTY_FORM);
      onClose();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Gagal mengajukan izin",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      animationType="slide"
      onRequestClose={handleClose}
      transparent
      visible={visible}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.backdrop}
      >
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View style={styles.titleWrap}>
              <Text style={styles.title}>Ajukan Izin Baru</Text>
              <Text style={styles.description}>
                Lengkapi data izin untuk dikirim ke HRD.
              </Text>
            </View>
            <Pressable
              accessibilityLabel="Tutup form pengajuan izin"
              accessibilityRole="button"
              onPress={handleClose}
              style={styles.closeButton}
            >
              <X color="#1A3C6E" size={22} strokeWidth={2.5} />
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={styles.scroll}
          >
            <Text style={styles.label}>Jenis Izin</Text>
            <View style={styles.typeWrap}>
              {TIPE_OPTIONS.map((option) => {
                const isActive = form.tipe === option.tipe;

                return (
                  <Pressable
                    accessibilityRole="button"
                    key={option.tipe}
                    disabled={isSubmitting}
                    onPress={() => {
                      setForm((currentForm) => ({
                        ...currentForm,
                        tipe: option.tipe,
                      }));
                    }}
                    style={[styles.typeChip, isActive && styles.activeTypeChip]}
                  >
                    <Text
                      style={[
                        styles.typeChipText,
                        isActive && styles.activeTypeChipText,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <DatePickerField
              label="Tanggal Mulai"
              minimumDate={today}
              onChange={(date) => {
                setSubmitError(undefined);
                setForm((currentForm) => ({
                  ...currentForm,
                  tanggalMulai: date,
                  tanggalSelesai:
                    date &&
                    currentForm.tanggalSelesai &&
                    currentForm.tanggalSelesai.getTime() < date.getTime()
                      ? null
                      : currentForm.tanggalSelesai,
                }));
              }}
              placeholder="Pilih tanggal mulai"
              value={form.tanggalMulai}
            />
            <DatePickerField
              label="Tanggal Selesai"
              minimumDate={form.tanggalMulai ?? today}
              onChange={(date) => {
                setSubmitError(undefined);
                setForm((currentForm) => ({
                  ...currentForm,
                  tanggalSelesai: date,
                }));
              }}
              placeholder="Pilih tanggal selesai"
              value={form.tanggalSelesai}
            />
            <FormField
              icon={<FileText color="#6B7280" size={21} strokeWidth={2.3} />}
              label="Keterangan"
              multiline
              onChangeText={(value) => {
                setSubmitError(undefined);
                setForm((currentForm) => ({
                  ...currentForm,
                  keterangan: value,
                }));
              }}
              placeholder="Tambahkan catatan singkat"
              value={form.keterangan}
            />

            <View style={styles.infoBox}>
              <ClipboardList color="#1A3C6E" size={22} strokeWidth={2.4} />
              <Text style={styles.infoText}>
                Pengajuan baru akan masuk sebagai status menunggu sampai HRD
                melakukan validasi.
              </Text>
            </View>

            {submitError ? (
              <Text style={styles.errorText}>{submitError}</Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              disabled={isSubmitDisabled}
              onPress={handleSubmit}
              style={[
                styles.submitButton,
                isSubmitDisabled && styles.disabledButton,
              ]}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.submitText}>Kirim Pengajuan</Text>
              )}
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
function formatApiDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
function FormField({
  icon,
  label,
  multiline = false,
  onChangeText,
  placeholder,
  value,
}: {
  icon: ReactNode;
  label: string;
  multiline?: boolean;
  onChangeText: (value: string) => void;
  placeholder: string;
  value: string;
}) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputBox, multiline && styles.textAreaBox]}>
        <View style={styles.inputIcon}>{icon}</View>
        <TextInput
          multiline={multiline}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#8A94A6"
          style={[styles.input, multiline && styles.textAreaInput]}
          textAlignVertical={multiline ? "top" : "center"}
          value={value}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  activeTypeChip: {
    backgroundColor: "#1A3C6E",
    borderColor: "#1A3C6E",
  },
  activeTypeChipText: {
    color: "#FFFFFF",
  },
  backdrop: {
    backgroundColor: "rgba(26, 26, 46, 0.28)",
    flex: 1,
    justifyContent: "flex-end",
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  description: {
    color: "#5C667A",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 20,
    marginTop: 3,
  },
  disabledButton: {
    backgroundColor: "#C4C6D0",
  },
  errorText: {
    color: "#E74C3C",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 14,
    textAlign: "center",
  },
  fieldGroup: {
    marginTop: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    paddingBottom: 8,
  },
  infoBox: {
    alignItems: "center",
    backgroundColor: "#D7E3FF",
    borderRadius: 16,
    flexDirection: "row",
    marginTop: 18,
    padding: 14,
  },
  infoText: {
    color: "#264679",
    flex: 1,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 19,
    marginLeft: 12,
  },
  input: {
    color: "#1A1A2E",
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    minHeight: 52,
  },
  inputBox: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    minHeight: 54,
    paddingHorizontal: 14,
  },
  inputIcon: {
    marginRight: 12,
  },
  label: {
    color: "#667899",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 8,
    textTransform: "uppercase",
  },
  scroll: {
    paddingHorizontal: 20,
  },
  sheet: {
    backgroundColor: "#F4F6FA",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "92%",
    paddingBottom: 28,
  },
  submitButton: {
    alignItems: "center",
    backgroundColor: "#1A3C6E",
    borderRadius: 12,
    height: 54,
    justifyContent: "center",
    marginTop: 20,
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  textAreaBox: {
    alignItems: "flex-start",
    minHeight: 96,
    paddingTop: 14,
  },
  textAreaInput: {
    minHeight: 76,
  },
  title: {
    color: "#1A3C6E",
    fontSize: 22,
    fontWeight: "800",
  },
  titleWrap: {
    flex: 1,
    paddingRight: 16,
  },
  typeChip: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: 10,
    marginRight: 10,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  typeChipText: {
    color: "#5C667A",
    fontSize: 13,
    fontWeight: "800",
  },
  typeWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
});
