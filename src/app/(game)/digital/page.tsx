import EvidenceCategoryPage from '@/components/investigation/EvidenceCategoryPage';

export default function DigitalEvidencePage() {
  return (
    <EvidenceCategoryPage
      title="DIGITAL"
      accent="EVIDENCE"
      category="phone-digital"
      emptyLabel="No digital evidence records are available for this case."
    />
  );
}
