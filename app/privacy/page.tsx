import type { Metadata } from "next";
import PrivacyContent from "../../components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | 合同会社KoS",
};

export default function Privacy() {
  return <PrivacyContent />;
}
