import { useLocale, useMessages } from "../i18n";
import type { ReactNode } from "react";
import { profile as profiles } from "../content/profile";
import { SocialLinks } from "./SocialLinks";

/**
 * 旧サイトの About（水色の丸にとんぼ、「I'm とんとんぼ」、職業、自己紹介、SNS）
 * lazyAvatar: アバターを遅延読み込みにする。React は loading="lazy" の無い画像を自動で preload するので、
 * ページの下のほうに置くとき（トップページ）は true にして preload させない。
 */
export function ProfileIntro({
  headingLevel = 2,
  lazyAvatar = false,
  children,
}: {
  headingLevel?: 1 | 2 | 3;
  lazyAvatar?: boolean;
  children?: ReactNode;
}) {
  const t = useMessages();
  const profile = profiles[useLocale()];
  const Tag = headingLevel === 1 ? "h1" : headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="profile">
      <div className="profile__img">
        <img
          src={profile.avatar}
          alt={t.about.avatarAlt(profile.name)}
          width={200}
          height={200}
          loading={lazyAvatar ? "lazy" : undefined}
        />
      </div>
      <div className="profile__body">
        <Tag className="profile__name">I&apos;m {profile.name}</Tag>
        <span className="profile__profession">{profile.profession}</span>
        {profile.bio.map((p) => (
          <p key={p} className="profile__text">
            {p}
          </p>
        ))}
        <SocialLinks />
        {children}
      </div>
    </div>
  );
}
