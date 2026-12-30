import useNavigation from "./useNavigation.js";
import useNotice from "./useNotice.js";

export default function useWorkspace(account) {
  const navigation = useNavigation();
  const { screen, navigate, setModal, modal, setPage, setPeriod } = navigation;
  const { notice, noticeError, notify, clearNotice } = useNotice();

  async function save(next, message) {
    await account.saveAccount(next);
    setModal(null);
    setPage(1);
    if (modal.title === "Add Medicine" || modal.title === "Reset Demo")
      navigate(modal.title === "Reset Demo" ? "Dashboard" : screen === "Dashboard" ? screen : "Inventory");
    if (modal.title.startsWith("Record")) setPeriod("Last 30 days");
    notify(message);
  }

  async function signOut() {
    try {
      await account.logout();
      clearNotice();
      navigate("Dashboard");
      setPeriod("Last 30 days");
      setModal(null);
    } catch (error) {
      notify(`Could not sign out: ${error.message}`, true);
    }
  }

  return { navigation, save, signOut, notice, noticeError };
}
