import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/admin.css";

export default function AdminLayout({children}) {
    return (
        <div className="admin-layout">
            <Sidebar />
            <div className="admin-main">{children}</div>
        </div>
    );
}