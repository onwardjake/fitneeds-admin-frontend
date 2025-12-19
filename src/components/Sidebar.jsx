import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { menu } from "../app/menu";

function isActivePath(current, target) {
    return current === target || current.startsWith(target + "/");
}

export default function Sidebar() {
    const { pathname } = useLocation();
    const navigate = useNavigate();

    // children이 있는 메뉴는 접힘/펼침 상태 관리
    const initialOpen = useMemo(() => {
        // 현재 경로가 속한 부모 메뉴는 자동으로 펼치기
        const open = {};
        for (const item of menu) {
            if (item.children?.some((c) => isActivePath(pathname, c.path))) {
                open[item.label] = true;
            }
        }
        return open;
    }, [pathname]);

    const [openMap, setOpenMap] = useState(initialOpen);

    const toggle = (label) => {
        setOpenMap((prev) => ({ ...prev, [label]: !prev[label] }));
    };

    return (
        <aside className="admin-sidebar">
            <h3 className="sidebar-title">관리자 시스템</h3> {/* :contentReference[oaicite:15]{index=15} */}

            <ul className="sidebar-menu">
                {menu.map((item) => {
                    const hasChildren = !!item.children?.length;

                    // 1depth active: (직접 path가 있으면 그걸로) or (자식 중 active면)
                    const active =
                        (item.path && isActivePath(pathname, item.path)) ||
                        (hasChildren && item.children.some((c) => isActivePath(pathname, c.path)));

                    return (
                        <li key={item.label}>
                            <div
                                className={`sidebar-item ${active ? "active" : ""}`}
                                onClick={() => {
                                    if (hasChildren) return toggle(item.label);
                                    if (item.path) navigate(item.path);
                                }}
                                role="button"
                                tabIndex={0}
                            >
                                <span>{item.label}</span>
                                {hasChildren ? <span>{openMap[item.label] ? "▼" : "▶"}</span> : null}
                            </div>

                            {hasChildren && openMap[item.label] ? (
                                <ul className="sidebar-children">
                                    {item.children.map((c) => (
                                        <li
                                            key={c.path}
                                            className={`sidebar-child ${isActivePath(pathname, c.path) ? "active" : ""}`}
                                            onClick={() => navigate(c.path)}
                                            role="button"
                                            tabIndex={0}
                                        >
                                            {c.label}
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
}