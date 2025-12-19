// src/app/menu.js
export const menu = [
    { label: "메인화면", path: "/", roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN", "INSTRUCTOR"]},
    { label: "사용자 관리", path: "/members", roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"] },
    { label: "운영자 관리", path: "/managers", roles: ["SYSTEM_ADMIN"] },
    { label: "지점 관리", path: "/branches", roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"] },
    {
        label: "센터 관리",
        roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"],
        children: [
            { label: "운동 프로그램 관리", path: "/branch/program" },
            { label: "운영 스케줄 관리", path: "/branch/schedule" },
        ],
    },
    { label: "운동 종목 관리", path: "/sportstype", roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"] },
    { label: "강사 관리", path: "/instructors", roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN", "INSTRUCTOR"] },
    {
        label: "내 수업 관리",
        roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN", "INSTRUCTOR"],
        children: [
            { label: "수업 스케줄", path: "/lecture/schedule" },
            { label: "수업 예약 현황", path: "/lecture/reservation" },
            { label: "정산 관리", path: "/lecture/payment" },
        ],
    },
    { label: "예약 관리", path: "/reservations", roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"] },
    {
        label: "이용권 관리",
        roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"],
        children: [
            { label: "이용권 거래 관리", path: "/ticket/trades" },
            { label: "이용권 상품 관리", path: "/ticket/product" },
            { label: "회원 이용권 관리", path: "/ticket/mgmt" },
            { label: "이용권 거래 통계", path: "/ticket/tradestat" },
            { label: "이용권 상품판매 통계", path: "/ticket/salesstat" },
        ],
    },
    {
        label: "결제 내역 관리",
        roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"],
        children: [
            { label: "이용권 결제 내역", path: "/payment/ticket" },
            { label: "단건 결제 내역", path: "/payment/one" },
        ],
    },
    { label: "공지사항 관리", path: "/notice", roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"] },
    { label: "FAQ 관리", path: "/faq", roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"] },
    { label: "커뮤니티 관리", path: "/community", roles: ["SYSTEM_ADMIN", "BRANCH_ADMIN"] },
];
