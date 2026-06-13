import { useState } from "react";
import {
  Briefcase,
  Building2,
  Hash,
  Lock,
  Plus,
  Search,
  User,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react-native";
import {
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

type EmployeeStatus = "Aktif" | "Cuti" | "Perlu Review";

type EmployeeItem = {
  id: string;
  initials: string;
  name: string;
  username: string;
  password: string;
  divisi: string;
  jabatan: string;
  nik: string;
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

const BASE_EMPLOYEE_TOTAL = 1248;

const INITIAL_EMPLOYEES: EmployeeItem[] = [
  {
    id: "emp-001",
    initials: "AS",
    name: "Andi Saputra",
    username: "andi.saputra",
    password: "123",
    divisi: "Produksi - Line 4",
    jabatan: "Operator",
    nik: "202301081",
    status: "Aktif",
  },
  {
    id: "emp-002",
    initials: "BK",
    name: "Budi Kusuma",
    username: "budi.kusuma",
    password: "123",
    divisi: "Logistik",
    jabatan: "Staff",
    nik: "202301082",
    status: "Perlu Review",
  },
  {
    id: "emp-003",
    initials: "CT",
    name: "Citra Triana",
    username: "citra.triana",
    password: "123",
    divisi: "HR & Admin",
    jabatan: "Admin",
    nik: "202301083",
    status: "Aktif",
  },
  {
    id: "emp-004",
    initials: "DR",
    name: "Dedi Riswan",
    username: "dedi.riswan",
    password: "123",
    divisi: "Quality Control",
    jabatan: "Inspector",
    nik: "202301084",
    status: "Cuti",
  },
  {
    id: "emp-005",
    initials: "EM",
    name: "Eka Mahendra",
    username: "eka.mahendra",
    password: "123",
    divisi: "Produksi - Line 2",
    jabatan: "Operator",
    nik: "202301085",
    status: "Aktif",
  },
];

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

function getInitials(name: string) {
  return name
    .split(/[.\s_-]/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function FormInput({
  icon: Icon,
  label,
  onChangeText,
  placeholder,
  secureTextEntry,
  value,
}: {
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
      <View className="h-[54px] flex-row items-center rounded-[12px] border border-[#E5E7EB] bg-white px-4">
        <Icon color="#6B7280" size={21} strokeWidth={2.3} />
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          className="ml-3 flex-1 text-[16px] font-medium text-[#1A1A2E]"
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#8A94A6"
          secureTextEntry={secureTextEntry}
          value={value}
        />
      </View>
    </View>
  );
}

function AddEmployeeModal({
  form,
  onChange,
  onClose,
  onSubmit,
  visible,
}: {
  form: EmployeeFormState;
  onChange: (field: keyof EmployeeFormState, value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
  visible: boolean;
}) {
  const isSubmitDisabled = Object.values(form).some(
    (value) => value.trim().length === 0,
  );

  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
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
                Data user dibuat statis untuk UI awal.
              </Text>
            </View>

            <Pressable
              accessibilityLabel="Tutup form tambah karyawan"
              accessibilityRole="button"
              className="h-11 w-11 items-center justify-center rounded-full bg-white"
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
              icon={User}
              label="Nama Panjang"
              onChangeText={(value) => {
                onChange("namaLengkap", value);
              }}
              placeholder="contoh: Rina Aprilia"
              value={form.namaLengkap}
            />
            <FormInput
              icon={User}
              label="Username"
              onChangeText={(value) => {
                onChange("username", value);
              }}
              placeholder="contoh: rina.aprilia"
              value={form.username}
            />
            <FormInput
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
              icon={Building2}
              label="Divisi"
              onChangeText={(value) => {
                onChange("divisi", value);
              }}
              placeholder="contoh: Produksi - Line 1"
              value={form.divisi}
            />
            <FormInput
              icon={Briefcase}
              label="Jabatan"
              onChangeText={(value) => {
                onChange("jabatan", value);
              }}
              placeholder="contoh: Operator"
              value={form.jabatan}
            />
            <FormInput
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
                Foto dapat ditambahkan setelah user login. Batas ukuran yang
                disiapkan untuk validasi adalah maksimal 1 MB.
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              className="mt-6 h-14 items-center justify-center rounded-[12px]"
              disabled={isSubmitDisabled}
              onPress={onSubmit}
              style={{
                backgroundColor: isSubmitDisabled ? "#C4C6D0" : "#1A3C6E",
              }}
            >
              <Text className="text-[16px] font-bold text-white">Simpan</Text>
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
      <View className="h-[52px] w-[52px] items-center justify-center rounded-full bg-[#1A3C6E]">
        <Text className="text-[16px] font-bold text-white">{item.initials}</Text>
      </View>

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
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [form, setForm] = useState<EmployeeFormState>(EMPTY_FORM);
  const employeeTotal =
    BASE_EMPLOYEE_TOTAL + employees.length - INITIAL_EMPLOYEES.length;

  const handleChange = (field: keyof EmployeeFormState, value: string) => {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  };

  const handleCloseModal = () => {
    setIsAddModalVisible(false);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = () => {
    const namaLengkap = form.namaLengkap.trim();
    const username = form.username.trim();
    const newEmployee: EmployeeItem = {
      id: `emp-${Date.now()}`,
      initials: getInitials(namaLengkap),
      name: namaLengkap,
      username,
      password: form.password.trim(),
      divisi: form.divisi.trim(),
      jabatan: form.jabatan.trim(),
      nik: form.nik.trim(),
      status: "Aktif",
    };

    setEmployees((currentEmployees) => [newEmployee, ...currentEmployees]);
    handleCloseModal();
  };

  return (
    <>
      <ScrollView
        className="flex-1 bg-[#F4F6FA]"
        contentContainerClassName="px-5 pb-32 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <View
          className="rounded-[16px] bg-[#1A3C6E] p-5"
          style={styles.cardShadow}
        >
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
                  {employeeTotal.toLocaleString("en-US")}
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

        <View className="mt-6 flex-row items-center rounded-[12px] border border-[#E5E7EB] bg-white px-4">
          <Search color="#6B7280" size={20} strokeWidth={2.4} />
          <TextInput
            className="h-12 flex-1 px-3 text-[15px] font-medium text-[#1A1A2E]"
            placeholder="Cari username, divisi, atau NIK"
            placeholderTextColor="#8A94A6"
          />
        </View>

        <View className="mt-6 rounded-[16px] bg-white" style={styles.cardShadow}>
          <View className="px-5 py-5">
            <Text className="text-[20px] font-bold text-[#1A1A2E]">
              Daftar Karyawan
            </Text>
          </View>

          {employees.map((item, index) => (
            <EmployeeRow
              item={item}
              key={item.id}
              showDivider={index > 0}
            />
          ))}
        </View>
      </ScrollView>

      <AddEmployeeModal
        form={form}
        onChange={handleChange}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        visible={isAddModalVisible}
      />
    </>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  rowDivider: {
    borderTopColor: "#E5E7EB",
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
