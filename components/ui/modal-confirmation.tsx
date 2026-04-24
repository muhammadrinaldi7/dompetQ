import { useAuthStore } from "@/store/useAuthStore";
import { usePropsStore } from "@/store/usePropsStore";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function ModalConfirmation() {
  const { openModal, setOpenModal } = usePropsStore();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    setOpenModal(false);
  };

  return (
    <Modal
      visible={openModal}
      transparent
      animationType="fade"
      onRequestClose={() => setOpenModal(false)}
    >
      <View className="flex-1 items-center justify-center bg-black/40">
        <View className="w-[270px] overflow-hidden rounded-[14px] bg-[#F2F2F2]">
          {/* Header & Message */}
          <View className="items-center px-4 pb-4 pt-5">
            <Text className="mb-1 text-center text-[17px] font-semibold text-black">
              Konfirmasi
            </Text>
            <Text className="text-center text-[13px] leading-[18px] text-gray-700">
              Apakah Anda yakin ingin keluar?
            </Text>
          </View>

          {/* Actions */}
          <View
            className="flex-row"
            style={{
              borderTopWidth: StyleSheet.hairlineWidth,
              borderColor: "rgba(60, 60, 67, 0.36)",
            }}
          >
            {/* Cancel Button */}
            <TouchableOpacity
              onPress={() => setOpenModal(false)}
              className="flex-1 items-center justify-center py-[11px]"
              activeOpacity={0.7}
            >
              <Text className="text-[17px] font-normal text-[#007AFF]">
                Batal
              </Text>
            </TouchableOpacity>

            {/* Vertical Divider */}
            <View
              style={{
                width: StyleSheet.hairlineWidth,
                backgroundColor: "rgba(60, 60, 67, 0.36)",
              }}
            />

            {/* Logout Button */}
            <TouchableOpacity
              onPress={handleLogout}
              className="flex-1 items-center justify-center py-[11px]"
              activeOpacity={0.7}
            >
              <Text className="text-[17px] font-semibold text-[#FF3B30]">
                Keluar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}