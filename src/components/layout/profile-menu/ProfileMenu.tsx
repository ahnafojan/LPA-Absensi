import { router } from "expo-router";
import { Check, KeyRound, LogOut, Pencil, X } from "lucide-react-native";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Alert,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { NotificationMenu } from "@/components/layout/NotificationMenu";
import { ApiRequestError } from "@/services/apiClient";
import {
  changeCurrentUserPasswordService,
  deleteCurrentUserPhotoService,
  updateCurrentUserProfileService,
  uploadCurrentUserPhotoService,
  type AuthUser,
  type UpdateCurrentUserProfilePayload,
  type UploadCurrentUserPhotoPayload,
} from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import { colors } from "@/styles/colors";

import { DeletePhotoConfirmDialog } from "./DeletePhotoConfirmDialog";
import { LogoutConfirmDialog } from "./LogoutConfirmDialog";
import { ProfileDetails } from "./ProfileDetails";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileHero } from "./ProfileHero";
import { ProfilePhotoSheet } from "./ProfilePhotoSheet";
import { ProfilePasswordForm } from "./ProfilePasswordForm";
import { profileMenuStyles as styles } from "./profileMenu.styles";
import type {
  PasswordFormErrors,
  PasswordFormField,
  PasswordFormValues,
  ProfileEditableField,
  ProfileFormErrors,
  ProfileFormValues,
} from "./profileMenu.types";

type ProfileMenuProps = {
  onClose: () => void;
  visible: boolean;
};

type ImagePickerAsset = import("expo-image-picker").ImagePickerAsset;
type ImagePickerModule = typeof import("expo-image-picker");

const MAX_PROFILE_PHOTO_BYTES = 3 * 1024 * 1024;
const ALLOWED_PHOTO_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];
const ALLOWED_PHOTO_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];
const PROFILE_ERROR_FIELDS: ProfileEditableField[] = [
  "name",
  "username",
  "nik",
  "divisi",
  "jabatan",
];
const PASSWORD_ERROR_FIELDS: PasswordFormField[] = [
  "currentPassword",
  "newPassword",
  "confirmPassword",
];

async function loadImagePickerModule(): Promise<ImagePickerModule> {
  try {
    return await import("expo-image-picker");
  } catch {
    throw new Error(
      "Modul kamera atau galeri belum tersedia di aplikasi ini. Build ulang aplikasi setelah menambahkan expo-image-picker.",
    );
  }
}

function createProfileForm(user: AuthUser | null): ProfileFormValues {
  return {
    divisi: user?.divisi ?? "",
    jabatan: user?.jabatan ?? "",
    name: user?.name ?? "",
    nik: user?.nik ?? "",
    photoUri: user?.photoUri ?? null,
    username: user?.username ?? "",
  };
}

function createPasswordForm(): PasswordFormValues {
  return {
    confirmPassword: "",
    currentPassword: "",
    newPassword: "",
  };
}

function validateProfileForm(
  form: ProfileFormValues,
  canEditWorkFields: boolean,
) {
  const errors: ProfileFormErrors = {};

  if (!form.name.trim()) {
    errors.name = "Nama wajib diisi";
  }

  if (!form.username.trim()) {
    errors.username = "Username wajib diisi";
  }

  if (canEditWorkFields && !form.nik.trim()) {
    errors.nik = "NIK wajib diisi";
  }

  return errors;
}

function validatePasswordForm(form: PasswordFormValues) {
  const errors: PasswordFormErrors = {};

  if (!form.currentPassword.trim()) {
    errors.currentPassword = "Password saat ini wajib diisi";
  }

  if (!form.newPassword.trim()) {
    errors.newPassword = "Password baru wajib diisi";
  }

  if (!form.confirmPassword.trim()) {
    errors.confirmPassword = "Konfirmasi password wajib diisi";
  } else if (form.confirmPassword !== form.newPassword) {
    errors.confirmPassword = "Konfirmasi password tidak sama";
  }

  return errors;
}

function trimProfileForm(
  form: ProfileFormValues,
  canEditWorkFields: boolean,
): UpdateCurrentUserProfilePayload {
  const payload: UpdateCurrentUserProfilePayload = {
    name: form.name.trim(),
    username: form.username.trim(),
  };

  if (canEditWorkFields) {
    payload.divisi = form.divisi.trim();
    payload.jabatan = form.jabatan.trim();
    payload.nik = form.nik.trim();
  }

  return payload;
}

function getFirstApiFieldError(value: unknown) {
  if (typeof value === "string" && value.trim()) {
    return value;
  }

  if (Array.isArray(value)) {
    const firstMessage = value.find(
      (item): item is string => typeof item === "string" && item.trim() !== "",
    );

    if (firstMessage) {
      return firstMessage;
    }
  }

  return undefined;
}

function mapApiFieldErrors<T extends string>(
  errors: Record<string, unknown> | undefined,
  fields: T[],
) {
  const nextErrors: Partial<Record<T, string>> = {};

  if (!errors) {
    return nextErrors;
  }

  for (const field of fields) {
    const message = getFirstApiFieldError(errors[field]);

    if (message) {
      nextErrors[field] = message;
    }
  }

  return nextErrors;
}

function getPhotoExtension(asset: ImagePickerAsset) {
  const name = asset.fileName ?? asset.uri.split("/").pop() ?? "";
  const extension = name.split("?")[0]?.split(".").pop()?.toLowerCase();

  return extension && extension !== name ? extension : undefined;
}

function getPhotoMimeType(asset: ImagePickerAsset) {
  if (asset.mimeType) {
    return asset.mimeType;
  }

  const extension = getPhotoExtension(asset);

  if (extension === "png") {
    return "image/png";
  }

  if (extension === "webp") {
    return "image/webp";
  }

  return "image/jpeg";
}

function validateProfilePhoto(asset: ImagePickerAsset) {
  if (asset.fileSize && asset.fileSize > MAX_PROFILE_PHOTO_BYTES) {
    return "Ukuran foto maksimal 3MB";
  }

  if (asset.mimeType && !ALLOWED_PHOTO_MIME_TYPES.includes(asset.mimeType)) {
    return "Format foto harus jpg, jpeg, png, atau webp";
  }

  const extension = getPhotoExtension(asset);

  if (extension && !ALLOWED_PHOTO_EXTENSIONS.includes(extension)) {
    return "Format foto harus jpg, jpeg, png, atau webp";
  }

  return undefined;
}

function createPhotoUploadPayload(
  asset: ImagePickerAsset,
): UploadCurrentUserPhotoPayload {
  const extension = getPhotoExtension(asset) ?? "jpg";

  return {
    name: asset.fileName ?? `profile-photo.${extension}`,
    type: getPhotoMimeType(asset),
    uri: asset.uri,
  };
}

export function ProfileMenu({ onClose, visible }: ProfileMenuProps) {
  const { width } = useWindowDimensions();
  const [slideProgress] = useState(() => new Animated.Value(0));
  const [editTransition] = useState(() => new Animated.Value(1));
  const [profileForm, setProfileForm] = useState<ProfileFormValues>(() =>
    createProfileForm(null),
  );
  const [profileErrors, setProfileErrors] = useState<ProfileFormErrors>({});
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isPhotoLoading, setIsPhotoLoading] = useState(false);
  const [photoPreviewUri, setPhotoPreviewUri] = useState<string | null>(null);
  const [isPhotoSheetVisible, setIsPhotoSheetVisible] = useState(false);
  const [isDeletePhotoDialogVisible, setIsDeletePhotoDialogVisible] =
    useState(false);
  const [isPasswordFormVisible, setIsPasswordFormVisible] = useState(false);
  const [passwordForm, setPasswordForm] = useState<PasswordFormValues>(() =>
    createPasswordForm(),
  );
  const [passwordErrors, setPasswordErrors] = useState<PasswordFormErrors>({});
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);
  const [isLogoutConfirmVisible, setIsLogoutConfirmVisible] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0);
  const role = useAuthStore((state) => state.role);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const updateCurrentUser = useAuthStore((state) => state.updateCurrentUser);
  const panelWidth = Math.min(width, 390);
  const canEditWorkFields = role === "hrd";
  const roleLabel = role === "hrd" ? "HRD" : "Karyawan";
  const displayName = isEditingProfile
    ? profileForm.name.trim() || profileForm.username.trim() || "Profil"
    : user?.name ?? user?.username ?? "Profil";
  const profileNik = isEditingProfile ? profileForm.nik : user?.nik;
  const profilePhotoUri =
    photoPreviewUri ?? (isEditingProfile ? profileForm.photoUri : user?.photoUri);
  const hasBlockingOverlay =
    isLogoutConfirmVisible || isDeletePhotoDialogVisible || isPhotoSheetVisible;
  const hasUnreadNotifications = unreadNotificationCount > 0;
  const translateX = slideProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [-panelWidth, 0],
  });
  const editAreaOpacity = editTransition.interpolate({
    inputRange: [0, 1],
    outputRange: [0.72, 1],
  });
  const editAreaTranslateY = editTransition.interpolate({
    inputRange: [0, 1],
    outputRange: [10, 0],
  });

  const animateEditAreaIn = () => {
    editTransition.setValue(0);
    Animated.timing(editTransition, {
      duration: 220,
      easing: Easing.out(Easing.cubic),
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const closeWithAnimation = useCallback(
    (afterClose?: () => void) => {
      Animated.timing(slideProgress, {
        duration: 220,
        easing: Easing.in(Easing.cubic),
        toValue: 0,
        useNativeDriver: true,
      }).start(() => {
        onClose();
        afterClose?.();
      });
    },
    [onClose, slideProgress],
  );

  const resetTransientState = useCallback(() => {
    setProfileForm(createProfileForm(user));
    setProfileErrors({});
    setIsEditingProfile(false);
    setIsSavingProfile(false);
    setIsPhotoLoading(false);
    setPhotoPreviewUri(null);
    setIsPhotoSheetVisible(false);
    setIsDeletePhotoDialogVisible(false);
    setIsPasswordFormVisible(false);
    setPasswordForm(createPasswordForm());
    setPasswordErrors({});
    setIsChangingPassword(false);
    editTransition.setValue(1);
  }, [editTransition, user]);

  const handleSessionExpired = async () => {
    await logout();
    onClose();
    router.replace("/login");
  };

  const handleApiFailure = async (error: unknown, fallbackMessage: string) => {
    if (error instanceof ApiRequestError) {
      if (error.status === 401) {
        await handleSessionExpired();
        return;
      }

      if (error.status === 403) {
        Alert.alert("Akses ditolak", error.message || "Akses ditolak");
        return;
      }

      Alert.alert("Terjadi kendala", error.message || fallbackMessage);
      return;
    }

    Alert.alert("Terjadi kendala", fallbackMessage);
  };

  const handleConfirmLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await logout();
      setIsLogoutConfirmVisible(false);
      onClose();
      router.replace("/login");
    } catch {
      setIsLoggingOut(false);
    }
  };

  const handleCancelLogout = () => {
    if (isLoggingOut) {
      return;
    }

    setIsLogoutConfirmVisible(false);
  };

  const handleDismissOverlay = () => {
    if (isLoggingOut) {
      return;
    }

    if (isLogoutConfirmVisible) {
      handleCancelLogout();
      return;
    }

    if (isDeletePhotoDialogVisible) {
      setIsDeletePhotoDialogVisible(false);
      return;
    }

    if (isPhotoSheetVisible) {
      setIsPhotoSheetVisible(false);
      return;
    }

    closeWithAnimation();
  };

  const handleStartEditingProfile = () => {
    setProfileForm(createProfileForm(user));
    setProfileErrors({});
    setIsPhotoSheetVisible(false);
    setIsDeletePhotoDialogVisible(false);
    setIsPasswordFormVisible(false);
    setPasswordErrors({});
    setPasswordForm(createPasswordForm());
    setIsEditingProfile(true);
    animateEditAreaIn();
  };

  const handleCancelEditingProfile = () => {
    if (isSavingProfile) {
      return;
    }

    setProfileForm(createProfileForm(user));
    setProfileErrors({});
    setIsEditingProfile(false);
  };

  const handleChangeProfileField = (
    field: ProfileEditableField,
    value: string,
  ) => {
    setProfileForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));

    setProfileErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      const { [field]: _removedError, ...nextErrors } = currentErrors;

      return nextErrors;
    });
  };

  const handleUploadSelectedAsset = async (
    selectedAsset: ImagePickerAsset,
  ) => {
    if (!user) {
      return;
    }

    const validationMessage = validateProfilePhoto(selectedAsset);

    if (validationMessage) {
      Alert.alert("Foto tidak valid", validationMessage);
      return;
    }

    setIsPhotoLoading(true);
    setPhotoPreviewUri(selectedAsset.uri);

    try {
      const currentUser = await uploadCurrentUserPhotoService(
        createPhotoUploadPayload(selectedAsset),
        user,
        role,
      );

      await updateCurrentUser(currentUser);
      setProfileForm(createProfileForm(currentUser.user));
      setPhotoPreviewUri(null);
      Alert.alert("Foto tersimpan", "Foto profil berhasil diperbarui.");
    } catch (error) {
      setPhotoPreviewUri(null);
      await handleApiFailure(error, "Foto profil belum tersimpan");
    } finally {
      setIsPhotoLoading(false);
    }
  };

  const handleOpenGallery = async () => {
    let imagePicker: ImagePickerModule;

    try {
      imagePicker = await loadImagePickerModule();
    } catch (error) {
      Alert.alert(
        "Fitur belum tersedia",
        error instanceof Error
          ? error.message
          : "Modul galeri belum tersedia di aplikasi ini.",
      );
      return;
    }

    const permission =
      await imagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Izin galeri dibutuhkan",
        "Aktifkan akses galeri untuk memilih foto profil.",
      );
      return;
    }

    const result = await imagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      mediaTypes: ["images"],
      quality: 0.82,
    });

    if (result.canceled || !result.assets?.[0]?.uri) {
      return;
    }

    await handleUploadSelectedAsset(result.assets[0]);
  };

  const handleOpenCamera = async () => {
    let imagePicker: ImagePickerModule;

    try {
      imagePicker = await loadImagePickerModule();
    } catch (error) {
      Alert.alert(
        "Fitur belum tersedia",
        error instanceof Error
          ? error.message
          : "Modul kamera belum tersedia di aplikasi ini.",
      );
      return;
    }

    const permission = await imagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Izin kamera dibutuhkan",
        "Aktifkan akses kamera untuk mengambil foto profil.",
      );
      return;
    }

    const result = await imagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      cameraType: imagePicker.CameraType.front,
      mediaTypes: ["images"],
      quality: 0.82,
    });

    if (result.canceled || !result.assets?.[0]?.uri) {
      return;
    }

    await handleUploadSelectedAsset(result.assets[0]);
  };

  const handlePickProfilePhoto = () => {
    if (isPhotoLoading || !user) {
      return;
    }

    setIsPhotoSheetVisible(true);
  };

  const handleDeleteProfilePhoto = async () => {
    if (isPhotoLoading || !user) {
      return;
    }

    setIsPhotoLoading(true);

    try {
      const currentUser = await deleteCurrentUserPhotoService(user, role);

      await updateCurrentUser(currentUser);
      setIsDeletePhotoDialogVisible(false);
      setProfileForm(createProfileForm(currentUser.user));
      setPhotoPreviewUri(null);
      Alert.alert("Foto dihapus", "Foto profil berhasil dihapus.");
    } catch (error) {
      await handleApiFailure(error, "Foto profil belum terhapus");
    } finally {
      setIsPhotoLoading(false);
    }
  };

  const handleRequestDeletePhoto = () => {
    if (!profilePhotoUri || isPhotoLoading) {
      return;
    }

    setIsPhotoSheetVisible(false);
    setIsDeletePhotoDialogVisible(true);
  };

  const handleSaveProfile = async () => {
    if (!user || isSavingProfile) {
      return;
    }

    const errors = validateProfileForm(profileForm, canEditWorkFields);

    if (Object.keys(errors).length > 0) {
      setProfileErrors(errors);
      return;
    }

    setIsSavingProfile(true);

    try {
      const currentUser = await updateCurrentUserProfileService(
        trimProfileForm(profileForm, canEditWorkFields),
      );

      await updateCurrentUser(currentUser);
      setProfileForm(createProfileForm(currentUser.user));
      setProfileErrors({});
      setIsEditingProfile(false);
      Alert.alert("Profil tersimpan", "Data profil berhasil diperbarui.");
    } catch (error) {
      if (error instanceof ApiRequestError && error.status !== 401) {
        const fieldErrors = mapApiFieldErrors(error.errors, PROFILE_ERROR_FIELDS);

        if (Object.keys(fieldErrors).length > 0) {
          setProfileErrors(fieldErrors);
          return;
        }
      }

      await handleApiFailure(error, "Profil belum tersimpan");
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleTogglePasswordForm = () => {
    setIsEditingProfile(false);
    setProfileErrors({});
    setIsPhotoSheetVisible(false);
    setIsDeletePhotoDialogVisible(false);
    setPasswordErrors({});
    setPasswordForm(createPasswordForm());
    setIsPasswordFormVisible((currentValue) => !currentValue);
    animateEditAreaIn();
  };

  const handleCancelPasswordForm = () => {
    if (isChangingPassword) {
      return;
    }

    setPasswordForm(createPasswordForm());
    setPasswordErrors({});
    setIsPasswordFormVisible(false);
  };

  const handleChangePasswordField = (
    field: PasswordFormField,
    value: string,
  ) => {
    setPasswordForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));

    setPasswordErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      const { [field]: _removedError, ...nextErrors } = currentErrors;

      return nextErrors;
    });
  };

  const handleSubmitPassword = async () => {
    if (isChangingPassword) {
      return;
    }

    const errors = validatePasswordForm(passwordForm);

    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }

    setIsChangingPassword(true);

    try {
      await changeCurrentUserPasswordService(passwordForm);
      setPasswordForm(createPasswordForm());
      setPasswordErrors({});
      setIsPasswordFormVisible(false);
      Alert.alert("Password tersimpan", "Password berhasil diperbarui.");
    } catch (error) {
      if (error instanceof ApiRequestError && error.status !== 401) {
        const fieldErrors = mapApiFieldErrors(error.errors, PASSWORD_ERROR_FIELDS);

        if (Object.keys(fieldErrors).length > 0) {
          setPasswordErrors(fieldErrors);
          return;
        }
      }

      await handleApiFailure(error, "Password belum tersimpan");
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleOpenProfileMenu = () => {
    resetTransientState();
    slideProgress.setValue(0);
    Animated.timing(slideProgress, {
      duration: 280,
      easing: Easing.out(Easing.cubic),
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <>
      <Modal
        animationType="none"
        onRequestClose={() => {
          if (isLoggingOut) {
            return;
          }

          handleDismissOverlay();
        }}
        onShow={handleOpenProfileMenu}
        transparent
        visible={visible}
      >
        <View style={styles.modalRoot}>
          <Animated.View
            style={[
              styles.animatedPanel,
              { transform: [{ translateX }], width: panelWidth },
            ]}
          >
            <SafeAreaView edges={["top"]} style={styles.container}>
              <ProfileHeader
                hasUnreadNotifications={hasUnreadNotifications}
                onClose={() => {
                  closeWithAnimation();
                }}
                onOpenNotifications={() => {
                  setIsNotificationVisible(true);
                }}
              />

              <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                style={styles.scroll}
              >
                <ProfileHero
                  displayName={displayName}
                  isPhotoLoading={isPhotoLoading}
                  metaText={`NIK ${profileNik || "-"} - ${roleLabel}`}
                  name={isEditingProfile ? profileForm.name : user?.name}
                  onDeletePhoto={
                    profilePhotoUri ? handleRequestDeletePhoto : undefined
                  }
                  onPickPhoto={handlePickProfilePhoto}
                  photoUri={profilePhotoUri}
                  username={
                    isEditingProfile ? profileForm.username : user?.username
                  }
                />

                <Animated.View
                  style={[
                    styles.editModeAnimatedArea,
                    {
                      opacity: editAreaOpacity,
                      transform: [{ translateY: editAreaTranslateY }],
                    },
                  ]}
                >
                  <ProfileDetails
                    canEditWorkFields={canEditWorkFields}
                    editable={isEditingProfile}
                    errors={profileErrors}
                    formValues={profileForm}
                    onChangeField={handleChangeProfileField}
                    user={user}
                  />

                  {isEditingProfile && !canEditWorkFields ? (
                    <Text style={styles.helperNote}>
                      Divisi, jabatan, dan NIK dikelola oleh HRD.
                    </Text>
                  ) : null}

                  <View style={styles.profileActions}>
                    {isEditingProfile ? (
                      <>
                        <Pressable
                          accessibilityRole="button"
                          disabled={isSavingProfile}
                          onPress={handleCancelEditingProfile}
                          style={[
                            styles.secondaryActionButton,
                            isSavingProfile && styles.disabledButton,
                          ]}
                        >
                          <X color={colors.white} size={18} strokeWidth={2.5} />
                          <Text style={styles.secondaryActionText}>Batal</Text>
                        </Pressable>
                        <Pressable
                          accessibilityRole="button"
                          disabled={isSavingProfile}
                          onPress={handleSaveProfile}
                          style={[
                            styles.primaryActionButton,
                            isSavingProfile && styles.disabledButton,
                          ]}
                        >
                          {isSavingProfile ? (
                            <ActivityIndicator color={colors.white} />
                          ) : (
                            <>
                              <Check
                                color={colors.white}
                                size={18}
                                strokeWidth={2.5}
                              />
                              <Text style={styles.primaryActionText}>Simpan</Text>
                            </>
                          )}
                        </Pressable>
                      </>
                    ) : (
                      <>
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => {
                            setIsLogoutConfirmVisible(true);
                          }}
                          style={styles.logoutButton}
                        >
                          <LogOut
                            color={colors.white}
                            size={17}
                            strokeWidth={2.4}
                          />
                          <Text style={styles.logoutText}>Logout</Text>
                        </Pressable>
                        <Pressable
                          accessibilityRole="button"
                          onPress={handleStartEditingProfile}
                          style={styles.editProfileButton}
                        >
                          <Pencil
                            color={colors.white}
                            size={17}
                            strokeWidth={2.5}
                          />
                          <Text style={styles.editProfileText}>Edit Profil</Text>
                        </Pressable>
                        <Pressable
                          accessibilityRole="button"
                          onPress={handleTogglePasswordForm}
                          style={styles.passwordActionButton}
                        >
                          <KeyRound
                            color={colors.white}
                            size={17}
                            strokeWidth={2.5}
                          />
                          <Text style={styles.passwordActionText}>
                            {isPasswordFormVisible ? "Tutup Password" : "Ganti Password"}
                          </Text>
                        </Pressable>
                      </>
                    )}
                  </View>

                  {isPasswordFormVisible ? (
                    <ProfilePasswordForm
                      errors={passwordErrors}
                      isLoading={isChangingPassword}
                      onCancel={handleCancelPasswordForm}
                      onChangeField={handleChangePasswordField}
                      onSubmit={handleSubmitPassword}
                      values={passwordForm}
                    />
                  ) : null}
                </Animated.View>
              </ScrollView>
            </SafeAreaView>
          </Animated.View>

          <Pressable
            accessibilityLabel="Tutup profil"
            accessibilityRole="button"
            disabled={isLoggingOut || hasBlockingOverlay}
            onPress={() => {
              handleDismissOverlay();
            }}
            style={styles.backdropTouchable}
          />

          {isPhotoSheetVisible ? (
            <ProfilePhotoSheet
              hasPhoto={Boolean(profilePhotoUri)}
              isLoading={isPhotoLoading}
              onClose={() => {
                setIsPhotoSheetVisible(false);
              }}
              onDeletePhoto={handleRequestDeletePhoto}
              onOpenCamera={() => {
                setIsPhotoSheetVisible(false);
                void handleOpenCamera();
              }}
              onOpenGallery={() => {
                setIsPhotoSheetVisible(false);
                void handleOpenGallery();
              }}
            />
          ) : null}

          {isDeletePhotoDialogVisible ? (
            <DeletePhotoConfirmDialog
              isLoading={isPhotoLoading}
              onCancel={() => {
                if (!isPhotoLoading) {
                  setIsDeletePhotoDialogVisible(false);
                }
              }}
              onConfirm={() => {
                void handleDeleteProfilePhoto();
              }}
            />
          ) : null}

          {isLogoutConfirmVisible ? (
            <LogoutConfirmDialog
              isLoading={isLoggingOut}
              onCancel={handleCancelLogout}
              onConfirm={handleConfirmLogout}
            />
          ) : null}
        </View>
      </Modal>

      <NotificationMenu
        onClose={() => {
          setIsNotificationVisible(false);
        }}
        onUnreadCountChange={setUnreadNotificationCount}
        visible={isNotificationVisible}
      />
    </>
  );
}
