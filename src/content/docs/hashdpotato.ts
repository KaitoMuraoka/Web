import type { AppGuide, AppPrivacy, AppSupport, AppTerms } from "../types";

/**
 * HashdPotato のサポート・プライバシーポリシー・利用規約・使い方。
 *
 * プライバシーポリシー・利用規約・使い方は、HashdPotato の公式サイト（hashdpotato.netlify.app）から文面をそのまま移したもの。
 * 要約・言い換え・追記はしていない（見出しの構成と Markdown への整形だけ）。移行元は各 source を参照。
 * 移行元の HTML で非表示（display:none）になっていた段落（位置情報の利用についての定型文）は、画面に出ていなかったので移していない。
 *
 * ⚠️ 法的な文面は、オーナーが確認するまで下書き扱い。
 * TODO(owner): 要確認。プライバシーポリシーは定型文の生成ツールで作られたもので、「IP アドレスや利用状況を収集する」
 *   「マーケティングの連絡に使う」「集計データを外部サービスに送る」と書かれている。アプリの詳細ページ（「入力内容を収集・送信することはありません」）や
 *   旧ポートフォリオサイト（ktombow-product.netlify.app/hashdpotato/privacy、「収集、保存、送信することはありません」）の記載と食い違うので、
 *   実際の挙動に合わせて書き直すか確認する。
 * TODO(owner): 要確認。連絡先がメールアドレス（移行元のまま）になっている。サポートページのフォームに切り替えるかを決める。
 */

/** 使い方の移行元 */
const GUIDE_SOURCE = "https://hashdpotato.netlify.app/guide/";

export const hashdpotatoPrivacy: AppPrivacy = {
  source: "https://hashdpotato.netlify.app/legal/privacy-policy/",
  // 移行元の「This privacy policy is effective as of 2025-09-24」から。改定の記録は無いので最終更新日も同じ日にしている
  establishedAt: "2025-09-24",
  lastUpdated: "2025-09-24",
  intro: `This privacy policy applies to the HashdPotato app (hereby referred to as "Application") for mobile devices that was created by KaitoMuraoka (hereby referred to as "Service Provider") as a Free service. This service is intended for use "AS IS".`,
  sections: [
    {
      heading: "Information Collection and Use",
      body: `The Application collects information when you download and use it. This information may include information such as

- Your device's Internet Protocol address (e.g. IP address)
- The pages of the Application that you visit, the time and date of your visit, the time spent on those pages
- The time spent on the Application
- The operating system you use on your mobile device

The Application does not gather precise information about the location of your mobile device.

The Service Provider may use the information you provided to contact you from time to time to provide you with important information, required notices and marketing promotions.

For a better experience, while using the Application, the Service Provider may require you to provide us with certain personally identifiable information. The information that the Service Provider request will be retained by them and used as described in this privacy policy.`,
    },
    {
      heading: "Third Party Access",
      body: `Only aggregated, anonymized data is periodically transmitted to external services to aid the Service Provider in improving the Application and their service. The Service Provider may share your information with third parties in the ways that are described in this privacy statement.

The Service Provider may disclose User Provided and Automatically Collected Information:

- as required by law, such as to comply with a subpoena, or similar legal process;
- when they believe in good faith that disclosure is necessary to protect their rights, protect your safety or the safety of others, investigate fraud, or respond to a government request;
- with their trusted services providers who work on their behalf, do not have an independent use of the information we disclose to them, and have agreed to adhere to the rules set forth in this privacy statement.`,
    },
    {
      heading: "Opt-Out Rights",
      body: `You can stop all collection of information by the Application easily by uninstalling it. You may use the standard uninstall processes as may be available as part of your mobile device or via the mobile application marketplace or network.`,
    },
    {
      heading: "Data Retention Policy",
      body: `The Service Provider will retain User Provided data for as long as you use the Application and for a reasonable time thereafter. If you'd like them to delete User Provided Data that you have provided via the Application, please contact them at kaitoboshi@icloud.com and they will respond in a reasonable time.`,
    },
    {
      heading: "Children",
      body: `The Service Provider does not use the Application to knowingly solicit data from or market to children under the age of 13.

The Service Provider does not knowingly collect personally identifiable information from children. The Service Provider encourages all children to never submit any personally identifiable information through the Application and/or Services. The Service Provider encourage parents and legal guardians to monitor their children's Internet usage and to help enforce this Policy by instructing their children never to provide personally identifiable information through the Application and/or Services without their permission. If you have reason to believe that a child has provided personally identifiable information to the Service Provider through the Application and/or Services, please contact the Service Provider (kaitoboshi@icloud.com) so that they will be able to take the necessary actions. You must also be at least 16 years of age to consent to the processing of your personally identifiable information in your country (in some countries we may allow your parent or guardian to do so on your behalf).`,
    },
    {
      heading: "Security",
      body: `The Service Provider is concerned about safeguarding the confidentiality of your information. The Service Provider provides physical, electronic, and procedural safeguards to protect information the Service Provider processes and maintains.`,
    },
    {
      heading: "Changes",
      body: `This Privacy Policy may be updated from time to time for any reason. The Service Provider will notify you of any changes to the Privacy Policy by updating this page with the new Privacy Policy. You are advised to consult this Privacy Policy regularly for any changes, as continued use is deemed approval of all changes.

This privacy policy is effective as of 2025-09-24`,
    },
    {
      heading: "Your Consent",
      body: `By using the Application, you are consenting to the processing of your information as set forth in this Privacy Policy now and as amended by us.`,
    },
    {
      heading: "Contact Us",
      body: `If you have any questions regarding privacy while using the Application, or have questions about the practices, please contact the Service Provider via email at kaitoboshi@icloud.com.`,
    },
  ],
  footnote: `This privacy policy page was generated by [App Privacy Policy Generator](https://app-privacy-policy-generator.nisrulz.com/)`,
};

export const hashdpotatoTerms: AppTerms = {
  kind: "custom",
  source: "https://hashdpotato.netlify.app/legal/terms-and-conditions/",
  // 移行元の「These terms and conditions are effective as of 2025-09-24」から
  establishedAt: "2025-09-24",
  lastUpdated: "2025-09-24",
  intro: `These terms and conditions apply to the HashdPotato app (hereby referred to as "Application") for mobile devices that was created by KaitoMuraoka (hereby referred to as "Service Provider") as a Free service.

Upon downloading or utilizing the Application, you are automatically agreeing to the following terms. It is strongly advised that you thoroughly read and understand these terms prior to using the Application. Unauthorized copying, modification of the Application, any part of the Application, or our trademarks is strictly prohibited. Any attempts to extract the source code of the Application, translate the Application into other languages, or create derivative versions are not permitted. All trademarks, copyrights, database rights, and other intellectual property rights related to the Application remain the property of the Service Provider.

The Service Provider is dedicated to ensuring that the Application is as beneficial and efficient as possible. As such, they reserve the right to modify the Application or charge for their services at any time and for any reason. The Service Provider assures you that any charges for the Application or its services will be clearly communicated to you.

The Application stores and processes personal data that you have provided to the Service Provider in order to provide the Service. It is your responsibility to maintain the security of your phone and access to the Application. The Service Provider strongly advise against jailbreaking or rooting your phone, which involves removing software restrictions and limitations imposed by the official operating system of your device. Such actions could expose your phone to malware, viruses, malicious programs, compromise your phone's security features, and may result in the Application not functioning correctly or at all.

Please be aware that the Service Provider does not assume responsibility for certain aspects. Some functions of the Application require an active internet connection, which can be Wi-Fi or provided by your mobile network provider. The Service Provider cannot be held responsible if the Application does not function at full capacity due to lack of access to Wi-Fi or if you have exhausted your data allowance.

If you are using the application outside of a Wi-Fi area, please be aware that your mobile network provider's agreement terms still apply. Consequently, you may incur charges from your mobile provider for data usage during the connection to the application, or other third-party charges. By using the application, you accept responsibility for any such charges, including roaming data charges if you use the application outside of your home territory (i.e., region or country) without disabling data roaming. If you are not the bill payer for the device on which you are using the application, they assume that you have obtained permission from the bill payer.

Similarly, the Service Provider cannot always assume responsibility for your usage of the application. For instance, it is your responsibility to ensure that your device remains charged. If your device runs out of battery and you are unable to access the Service, the Service Provider cannot be held responsible.

In terms of the Service Provider's responsibility for your use of the application, it is important to note that while they strive to ensure that it is updated and accurate at all times, they do rely on third parties to provide information to them so that they can make it available to you. The Service Provider accepts no liability for any loss, direct or indirect, that you experience as a result of relying entirely on this functionality of the application.

The Service Provider may wish to update the application at some point. The application is currently available as per the requirements for the operating system (and for any additional systems they decide to extend the availability of the application to) may change, and you will need to download the updates if you want to continue using the application. The Service Provider does not guarantee that it will always update the application so that it is relevant to you and/or compatible with the particular operating system version installed on your device. However, you agree to always accept updates to the application when offered to you. The Service Provider may also wish to cease providing the application and may terminate its use at any time without providing termination notice to you. Unless they inform you otherwise, upon any termination, (a) the rights and licenses granted to you in these terms will end; (b) you must cease using the application, and (if necessary) delete it from your device.`,
  sections: [
    {
      heading: "Changes to These Terms and Conditions",
      body: `The Service Provider may periodically update their Terms and Conditions. Therefore, you are advised to review this page regularly for any changes. The Service Provider will notify you of any changes by posting the new Terms and Conditions on this page.

These terms and conditions are effective as of 2025-09-24`,
    },
    {
      heading: "Contact Us",
      body: `If you have any questions or suggestions about the Terms and Conditions, please do not hesitate to contact the Service Provider at kaitoboshi@icloud.com.`,
    },
  ],
  footnote: `This Terms and Conditions page was generated by [App Privacy Policy Generator](https://app-privacy-policy-generator.nisrulz.com/)`,
};

/** 使い方。移行元の見出しの絵文字（📱 など）は飾りなので外している。手順の番号は番号付きリストにしている */
export const hashdpotatoGuide: AppGuide = {
  source: GUIDE_SOURCE,
  sections: [
    {
      heading: "インストール",
      body: `1. **AppStore からアプリをインストールしてください**
2. **アプリを一度起動して、初期セットアップを済ませる**`,
    },
    {
      heading: "キーボードを有効化",
      body: `1. **設定** → **一般** → **キーボード** → **キーボード**
2. **新しいキーボードを追加** → **該当のアプリを選択**`,
    },
    {
      heading: "設定の並び替え（任意）",
      body: `1. **設定** → **一般** → **キーボード** → **キーボード**
2. **右上の編集** → **アプリ名を上位または下位にドラッグ**

💡 よく使うキーボードを上位に配置すると、切り替えがより便利になります`,
    },
    {
      heading: "入力中の切り替え",
      body: `**地球儀（🌐）キーを長押し** → **HashdPotato を選択**`,
    },
    {
      heading: "注意事項",
      body: `- キーボードが表示されない場合は、設定を再確認してください
- アプリを削除すると、登録したハッシュタグも削除されます`,
    },
  ],
};

/**
 * サポートページの FAQ。移行元のお問い合わせページ（hashdpotato.netlify.app/support/）には FAQ が無かったので、
 * 回答は使い方（GUIDE_SOURCE）の文面をそのまま使い、質問の文だけを新たに書いた。
 * TODO(owner): 要確認。質問の文面と、ほかに載せたい FAQ があるかを確認する。
 */
export const hashdpotatoSupport: AppSupport = {
  faq: [
    {
      q: "キーボードが表示されません",
      a: `キーボードが表示されない場合は、設定を再確認してください

設定の手順は[使い方](/apps/hashdpotato/guide/)をご覧ください。`,
    },
    {
      q: "入力中に HashdPotato のキーボードに切り替えるには？",
      a: `**地球儀（🌐）キーを長押し** → **HashdPotato を選択**`,
    },
    {
      q: "アプリを削除すると、登録したハッシュタグはどうなりますか？",
      a: `アプリを削除すると、登録したハッシュタグも削除されます`,
    },
  ],
};

// ---------- 英語版 ----------
// プライバシーポリシーと利用規約は原文が英語なので、翻訳は無い。

/** 使い方の英訳。iOS の設定の項目名は、英語の iOS の表記にしている */
export const hashdpotatoGuideEn: AppGuide = {
  source: GUIDE_SOURCE,
  sections: [
    {
      heading: "Install the app",
      body: `1. **Install the app from the App Store**
2. **Open the app once and complete the initial setup**`,
    },
    {
      heading: "Enable the keyboard",
      body: `1. **Settings** → **General** → **Keyboard** → **Keyboards**
2. **Add New Keyboard** → **Select HashdPotato**`,
    },
    {
      heading: "Reorder your keyboards (optional)",
      body: `1. **Settings** → **General** → **Keyboard** → **Keyboards**
2. **Tap Edit in the upper right** → **Drag the app name up or down**

💡 Placing the keyboards you use most near the top makes switching easier`,
    },
    {
      heading: "Switch keyboards while typing",
      body: `**Touch and hold the globe (🌐) key** → **Select HashdPotato**`,
    },
    {
      heading: "Notes",
      body: `- If the keyboard doesn't appear, please check your settings again
- Deleting the app also deletes your saved hashtags`,
    },
  ],
};

/** FAQ の英訳 */
export const hashdpotatoSupportEn: AppSupport = {
  faq: [
    {
      q: "The keyboard doesn't appear",
      a: `If the keyboard doesn't appear, please check your settings again.

See the [user guide](/apps/hashdpotato/guide/) for the setup steps.`,
    },
    {
      q: "How do I switch to the HashdPotato keyboard while typing?",
      a: `**Touch and hold the globe (🌐) key** → **Select HashdPotato**`,
    },
    {
      q: "What happens to my saved hashtags if I delete the app?",
      a: `Deleting the app also deletes your saved hashtags.`,
    },
  ],
};
