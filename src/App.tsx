import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import {
  BAN_NGANH_ITEMS,
  CAC_KHOI_ITEMS,
  CA_DOAN_ITEMS,
  HOI_DOAN_ITEMS,
  MAU_DON_ITEMS,
  PARISH_COUNCIL_ITEMS,
} from "@/data/groupsData";
import { BulletinsPage } from "@/pages/BulletinsPage";
import { ContactPage } from "@/pages/ContactPage";
import { ContributionsPage } from "@/pages/ContributionsPage";
import { HomePage } from "@/pages/HomePage";
import { NestedSectionPage } from "@/pages/NestedSectionPage";
import { ProgramDetailPage } from "@/pages/ProgramDetailPage";
import { SchoolPage } from "@/pages/SchoolPage";
import { SignInPage } from "@/pages/SignInPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />

          <Route
            path="hoi-doan/:slug?"
            element={
              <NestedSectionPage
                basePath="/hoi-doan"
                sectionTitle={{ vi: "Hội Đoàn", en: "Associations" }}
                items={HOI_DOAN_ITEMS}
              />
            }
          />

          <Route
            path="ban-nganh/:slug?"
            element={
              <NestedSectionPage
                basePath="/ban-nganh"
                sectionTitle={{ vi: "Ban Ngành", en: "Ministries" }}
                items={BAN_NGANH_ITEMS}
              />
            }
          />

          <Route
            path="parish-council/:slug?"
            element={
              <NestedSectionPage
                basePath="/parish-council"
                sectionTitle={{ vi: "Hội Đồng Giáo Xứ", en: "Parish Council" }}
                items={PARISH_COUNCIL_ITEMS}
              />
            }
          />

          <Route
            path="cac-khoi/:slug?"
            element={
              <NestedSectionPage
                basePath="/cac-khoi"
                sectionTitle={{ vi: "Các Khối", en: "Parish Divisions" }}
                items={CAC_KHOI_ITEMS}
              />
            }
          />

          <Route
            path="ca-doan/:slug?"
            element={
              <NestedSectionPage
                basePath="/ca-doan"
                sectionTitle={{ vi: "Ca Đoàn", en: "Choirs" }}
                items={CA_DOAN_ITEMS}
              />
            }
          />

          <Route
            path="mau-don/:slug?"
            element={
              <NestedSectionPage
                basePath="/mau-don"
                sectionTitle={{ vi: "Mẫu Đơn", en: "Forms" }}
                items={MAU_DON_ITEMS}
              />
            }
          />

          <Route path="ban-tin-muc-vu" element={<BulletinsPage />} />
          <Route path="danh-sach-dong-gop/:slug?" element={<ContributionsPage />} />
          <Route path="truong-giao-ly-viet-ngu" element={<SchoolPage />} />
          <Route path="chuong-trinh/:slug" element={<ProgramDetailPage />} />
          <Route path="lien-lac" element={<ContactPage />} />
          <Route path="sign-in" element={<SignInPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
