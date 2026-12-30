import React from "react";
import Brand from "./ui/Brand.jsx";
import Editor from "./editor/Editor.jsx";
import Login from "./login/Login.jsx";
import useAccount from "./app/useAccount.js";
import useWorkspace from "./app/useWorkspace.js";
import Workspace from "./layout/Workspace.jsx";
import Toast from "./ui/Toast.jsx";

export default function App() {
  const account = useAccount();
  const { authReady, authError, onLogin, onDemo, data, demo, hasArchive } = account;
  const { navigation, save, signOut, notice, noticeError } = useWorkspace(account);
  const { modal, open, setModal } = navigation;

  if (!authReady) return <div className="loading" role="status"><Brand /></div>;
  if (!data) {
    return <Login authError={authError} onDemo={onDemo} onLogin={onLogin} />;
  }
  return (
    <>
      <Workspace data={data} navigation={navigation} demo={demo} hasArchive={hasArchive} signOut={signOut} />
      {modal && (
        <Editor
          key={modal.title}
          modal={modal}
          demo={demo}
          hasArchive={hasArchive}
          data={data}
          open={open}
          close={() => setModal(null)}
          save={save}
        />
      )}
      {notice && <Toast notice={notice} noticeError={noticeError} />}
    </>
  );
}
