import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import SportTypeList from "../pages/sportstype/SportTypeList";
import Mainpage from "../pages/Mainpage";

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <AdminLayout>
                            <Mainpage />
                        </AdminLayout>
                    }
                />
                <Route
                    path="/sportstype"
                    element={
                        <AdminLayout>
                            <SportTypeList />
                        </AdminLayout>
                    }
                />
                {/* 그 외는 / 으로 */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}