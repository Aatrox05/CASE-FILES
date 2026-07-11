import EvidenceCategoryPage from '@/components/investigation/EvidenceCategoryPage';

export default function FinancialEvidencePage() {
  return (
    <EvidenceCategoryPage
      title="FINANCIAL"
      accent="EVIDENCE"
      category="financial"
      emptyLabel="No financial evidence records are available for this case."
    />
  );
}
