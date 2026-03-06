import type { Metadata } from "next";
import LegalContent from "../../components/LegalContent";

export const metadata: Metadata = {
  title: "Legal | 合同会社KoS",
};

export default function Legal() {
  return <LegalContent />;
}
