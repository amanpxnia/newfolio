import type { Metadata } from "next";
import { Shell, PageHead, Block } from "@/components/Shell";
import { socialsConfirmed } from "@/content/site";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "Official accounts", description: "The only accounts Aman Punia runs." };

export default async function VerifyPage() {
  const content = await getContent();
  const { profile, socials } = content.profile;
  const t = content.copy.verify;
  const live = socialsConfirmed ? socials.filter((s) => s.url) : [];
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} lede={t.lede} />
      <div className="wrap pb-28 pt-10">
        <Block label={t.accountsLabel}>
          {socialsConfirmed && (live.length > 0 || profile.email) ? (
            <ul className="grid gap-3">
              {live.map((s) => (
                <li key={s.id} className="card flex items-center justify-between p-5">
                  <span className="font-semibold">{s.label}</span>
                  <a href={s.url} target="_blank" rel="me noopener" className="tlink text-[15px]">{s.url.replace(/^https?:\/\//, "")} <Icon name="arrow-up-right" /></a>
                </li>
              ))}
              {profile.email && (
                <li className="card flex items-center justify-between p-5">
                  <span className="font-semibold">{t.email}</span>
                  <a href={`mailto:${profile.email}`} className="tlink text-[15px]">{profile.email}</a>
                </li>
              )}
            </ul>
          ) : (
            <p className="text-[17px] text-muted">{t.pending}</p>
          )}
        </Block>
        <Block label={t.goodToKnowLabel}>
          <ul className="grid gap-3 text-[17px]">
            {t.goodToKnow.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </Block>
      </div>
    </Shell>
  );
}
