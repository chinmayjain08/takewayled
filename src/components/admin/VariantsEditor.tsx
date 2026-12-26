'use client';

import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ProductVariant } from '@/types/product';

const FIELDS: { key: keyof ProductVariant; label: string; placeholder: string }[] = [
  { key: 'model', label: 'Model code *', placeholder: 'e.g. TK-SP-100W' },
  { key: 'wattage', label: 'Wattage *', placeholder: 'e.g. 100W' },
  { key: 'capacity', label: 'Battery / Lumens', placeholder: 'e.g. 12,000 LM' },
  { key: 'dimensions', label: 'Dimensions', placeholder: 'e.g. 680 x 280 x 85 mm' },
  { key: 'solarPanel', label: 'Solar panel', placeholder: 'e.g. Mono 18V 60W' },
  { key: 'battery', label: 'Battery', placeholder: 'e.g. LiFePO4 12.8V 30Ah' },
  { key: 'ledSpec', label: 'LED / Optics', placeholder: 'e.g. SMD 3030, 150 lm/W' },
  { key: 'outputs', label: 'Outputs & ports', placeholder: 'e.g. 1x AC 220V, 2x USB-C' },
  { key: 'specialFeature', label: 'Highlights', placeholder: 'e.g. Motion sensor' },
  { key: 'image_url', label: 'Photo URL', placeholder: 'https://... or /products/...' },
];

interface VariantsEditorProps {
  variants: ProductVariant[];
  onChange: (variants: ProductVariant[]) => void;
}

/** Edits the models shown as selectable options on the product page. */
export default function VariantsEditor({ variants, onChange }: VariantsEditorProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(variants.length === 1 ? 0 : null);

  const add = () => {
    setOpenIndex(variants.length);
    onChange([...variants, { model: '', name: '', wattage: '', capacity: '' }]);
  };

  const remove = (index: number) => {
    setOpenIndex(null);
    onChange(variants.filter((_, i) => i !== index));
  };

  const update = (index: number, key: keyof ProductVariant, value: string) =>
    onChange(variants.map((v, i) => (i === index ? { ...v, [key]: value } : v)));

  return (
    <fieldset className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-3">
      <legend className="sr-only">Models</legend>
      <div className="flex justify-between items-center gap-3">
        <div>
          <div className="text-slate-700 dark:text-zinc-300 font-bold">Models shown on the product page ({variants.length})</div>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 font-sans">
            Customers pick one of these to see its specs and photo. Leave empty to show only the main details.
          </p>
        </div>
        <button
          type="button"
          onClick={add}
          className="shrink-0 inline-flex items-center px-3 py-2 rounded-lg bg-slate-200 dark:bg-zinc-800 hover:bg-slate-300 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          Add model
        </button>
      </div>

      {variants.map((variant, index) => (
        <details
          key={index}
          open={openIndex === index}
          className="rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
        >
          <summary
            onClick={(e) => {
              e.preventDefault();
              setOpenIndex(openIndex === index ? null : index);
            }}
            className="cursor-pointer p-3 text-slate-800 dark:text-zinc-200"
          >
            {variant.model || 'New model'} {variant.wattage && `(${variant.wattage})`}
          </summary>
          <div className="p-3 pt-0 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FIELDS.map(({ key, label, placeholder }) => (
              <label key={key} className="block text-slate-700 dark:text-zinc-300">
                <span className="block mb-1">{label}</span>
                <input
                  type="text"
                  value={variant[key] || ''}
                  placeholder={placeholder}
                  onChange={(e) => update(index, key, e.target.value)}
                  className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-800 rounded-lg p-2 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400"
                />
              </label>
            ))}
            <button
              type="button"
              onClick={() => remove(index)}
              className="sm:col-span-2 inline-flex items-center justify-self-start text-red-600 dark:text-red-400 hover:underline"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1" />
              Remove this model
            </button>
          </div>
        </details>
      ))}
    </fieldset>
  );
}
