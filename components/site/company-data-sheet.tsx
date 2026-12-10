import { AnimatedCopy } from "@/components/site/animated-copy";
import { companyData } from "@/lib/company-data";
export function CompanyDataSheet() {
  return (
    <dl aria-label="Felix Controls company data">
      {companyData.map(([field, value]) => (
        <div
          key={field}
          className="grid grid-cols-[minmax(138px,_0.7fr)_minmax(0,_2fr)] gap-x-10 py-[0_24px] last:pb-0 max-phone:gap-2 max-phone:pb-[26px] max-narrow:grid-cols-[minmax(0,_1fr)]"
        >
          <dt className="m-0 font-reading text-[15px] leading-[1.28] font-normal text-link max-phone:text-[14px]">
            <AnimatedCopy>{field}</AnimatedCopy>
          </dt>
          <dd className="m-0 font-reading text-[20.9px] leading-[1.32] font-normal text-ink max-phone:text-[17.6px] phone:text-[15.4px]">
            <AnimatedCopy>{value}</AnimatedCopy>
          </dd>
        </div>
      ))}
    </dl>
  );
}
