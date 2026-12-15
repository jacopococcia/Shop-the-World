import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Product, ProductStatus } from '../../types/catalog';
import { evaluateEditorialCompliance } from '../../utils/catalogEngine';

interface PublishControlsProps {
  product: Product;
  existingProducts: Product[];
  onStatusChange: (status: ProductStatus) => void;
  onDisclosureToggle: (checked: boolean) => void;
  onSave: (targetStatus?: ProductStatus) => void;
  saving: boolean;
}

export function PublishControls({
  product,
  existingProducts,
  onStatusChange,
  onDisclosureToggle,
  onSave,
  saving,
}: PublishControlsProps) {
  const checkForApproval = evaluateEditorialCompliance(
    { ...product, status: 'approved' },
    existingProducts
  );
  const currentCheck = evaluateEditorialCompliance(product, existingProducts);

  return (
    <div className="space-y-4 rounded-xl border border-[#e1e7ec] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eef2f6] pb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#12304a]">Editorial Workflow & Publish Guard</h3>
          <p className="text-xs text-[#5a6876]">
            AI-assisted drafts cannot be published automatically; human approval and disclosure checks are mandatory.
          </p>
        </div>

        <select
          aria-label="Editorial workflow status"
          value={product.status}
          onChange={(e) => onStatusChange(e.target.value as ProductStatus)}
          className="h-10 rounded-lg border border-[#e1e7ec] bg-[#f7f9fb] px-3 text-xs font-semibold text-[#12304a]"
        >
          <option value="draft">Draft</option>
          <option value="needs_review">Needs review</option>
          <option value="approved">Approved</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#e1e7ec] bg-[#f7f9fb] p-3.5 text-xs text-[#17202a]">
        <input
          type="checkbox"
          checked={product.affiliateDisclosureConfirmed}
          onChange={(e) => onDisclosureToggle(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#cbd5e1] text-[#12304a]"
        />
        <span>
          I confirm this product includes transparent affiliate disclosure, accurate source
          attribution, and zero unverified claims or fabricated reviews.
        </span>
      </label>

      {currentCheck.blockingErrors.length > 0 && (
        <div
          role="alert"
          className="rounded-lg border border-[#d96c4f]/40 bg-[#fff5f2] p-3.5 text-xs text-[#9c3b23]"
        >
          <div className="mb-1.5 flex items-center gap-1.5 font-semibold">
            <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Required before publishing ({currentCheck.blockingErrors.length})</span>
          </div>
          <ul className="list-disc space-y-1 pl-5">
            {currentCheck.blockingErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {currentCheck.warnings.length > 0 && (
        <div className="rounded-lg border border-[#e9a23b]/50 bg-[#fdf8ef] p-3.5 text-xs text-[#694813]">
          <div className="mb-1 flex items-center gap-1.5 font-semibold">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Pre-launch reminders</span>
          </div>
          <ul className="list-disc space-y-1 pl-5">
            {currentCheck.warnings.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      {checkForApproval.canPublish && (
        <div className="flex items-center gap-2 text-xs font-medium text-[#2f8f68]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>All mandatory publication & compliance checks passed.</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          disabled={saving}
          onClick={() => onSave()}
          className="min-h-[44px] rounded-lg border border-[#e1e7ec] bg-white px-4 py-2 text-xs font-semibold text-[#12304a] hover:bg-[#f7f9fb] disabled:opacity-60"
        >
          {saving ? 'Saving…' : 'Save Current Status'}
        </button>

        <button
          type="button"
          disabled={saving || !checkForApproval.canPublish}
          onClick={() => onSave('published')}
          className="min-h-[44px] rounded-lg bg-[#12304a] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0b2033] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Approve & Publish Live
        </button>
      </div>
    </div>
  );
}
