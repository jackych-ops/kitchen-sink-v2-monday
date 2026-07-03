import { Navigate, Route, Routes } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Concepts } from "@/examples/Concepts/Concepts";
import { AppContext } from "@/examples/AppContext/AppContext";
import { AppFeatureKind } from "@/examples/AppFeatureKind/AppFeatureKind";
import { SdkActions } from "@/examples/SdkActions/SdkActions";
import { ListenToEvents } from "@/examples/ListenToEvents/ListenToEvents";
import { ListenBoardFilter } from "@/examples/ListenBoardFilter/ListenBoardFilter";
import { StorageApi } from "@/examples/StorageApi/StorageApi";
import { AppSettings } from "@/examples/AppSettings/AppSettings";
import { GetWorkspaces } from "@/examples/GetWorkspaces/GetWorkspaces";
import { GetBoards } from "@/examples/GetBoards/GetBoards";
import { GetItems } from "@/examples/GetItems/GetItems";
import { GetUpdates } from "@/examples/GetUpdates/GetUpdates";
import { ColumnValues } from "@/examples/ColumnValues/ColumnValues";
import { GetSubitems } from "@/examples/GetSubitems/GetSubitems";
import { CreateItem } from "@/examples/CreateItem/CreateItem";
import { UpdateColumn } from "@/examples/UpdateColumn/UpdateColumn";
import { CreateUpdate } from "@/examples/CreateUpdate/CreateUpdate";
import { DeleteItem } from "@/examples/DeleteItem/DeleteItem";
import { ManageSubitems } from "@/examples/ManageSubitems/ManageSubitems";
import { UploadFile } from "@/examples/UploadFile/UploadFile";
import { Webhooks } from "@/examples/Webhooks/Webhooks";

export function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/concepts" replace />} />
          <Route path="/concepts" element={<Concepts />} />
          <Route path="/app-context" element={<AppContext />} />
          <Route path="/app-feature-kind" element={<AppFeatureKind />} />
          <Route path="/sdk-actions" element={<SdkActions />} />
          <Route path="/listen-events" element={<ListenToEvents />} />
          <Route path="/listen-board-filter" element={<ListenBoardFilter />} />
          <Route path="/storage-api" element={<StorageApi />} />
          <Route path="/app-settings" element={<AppSettings />} />
          <Route path="/get-workspaces" element={<GetWorkspaces />} />
          <Route path="/get-boards" element={<GetBoards />} />
          <Route path="/get-items" element={<GetItems />} />
          <Route path="/get-updates" element={<GetUpdates />} />
          <Route path="/column-values" element={<ColumnValues />} />
          <Route path="/get-subitems" element={<GetSubitems />} />
          <Route path="/create-item" element={<CreateItem />} />
          <Route path="/update-column" element={<UpdateColumn />} />
          <Route path="/create-update" element={<CreateUpdate />} />
          <Route path="/delete-item" element={<DeleteItem />} />
          <Route path="/subitems" element={<ManageSubitems />} />
          <Route path="/upload-file" element={<UploadFile />} />
          <Route path="/webhooks" element={<Webhooks />} />
        </Routes>
      </main>
    </div>
  );
}
