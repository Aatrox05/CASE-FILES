import EvidenceCategoryPage from '@/components/investigation/EvidenceCategoryPage';

export default function ForensicsPage() {
  return (
    <EvidenceCategoryPage
      title="FORENSICS"
      accent="LAB"
      category="forensics"
      emptyLabel="No forensic lab records are available for this case."
    />
  );
}
