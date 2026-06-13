export default function ShintoConstructionPage() {
  const works = [
    "医院・クリニック設計",
    "薬局・保険薬局",
    "店舗デザイン",
    "住宅リノベーション",
    "開業サポート",
    "内装・施工管理",
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,white,transparent_40%)]" />

        <div className="relative max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.35em] text-sm text-gray-300 mb-6">
              Kyoto / Shiga / Osaka
            </p>

            <h1 className="text-6xl leading-tight font-black mb-8">
              新都建設
              <span className="block text-3xl md:text-4xl mt-4 text-gray-300 font-medium">
                医院建築・店舗設計のプロフェッショナル
              </span>
            </h1>

            <p className="text-lg text-gray-200 leading-relaxed mb-8">
              わたしたちは京都・滋賀・大阪を中心とした関西エリアで、
              医院（診療所）・薬局（保険薬局）・各種店舗・住宅の設計および施工を行っています。
              医院建築では百数十件以上の開業サポート実績を持ち、
              豊富な経験を持つスタッフがあらゆるニーズに対応します。
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
              {works.map((item) => (
                <div
                  key={item}
                  className="bg-white/10 border border-white/10 rounded-2xl px-4 py-3 text-sm backdrop-blur"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="tel:075-802-1212"
                className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold shadow-2xl hover:scale-105 transition"
              >
                📞 075-802-1212
              </a>

              <a
                href="https://www.shinto-group.jp/about/"
                className="border border-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-gray-900 transition"
              >
                会社概要を見る
              </a>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[32px] p-10 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold">お客様の声</h2>
              <span className="text-sm bg-white/10 px-4 py-2 rounded-full">
                REVIEW
              </span>
            </div>

            <div className="space-y-6 text-gray-100 leading-relaxed text-lg">
              <p>
                「クリニックの内装をお願いしました。社長さんは最新情報にも非常に詳しく、こちらの要望以上の提案をしてくださいました。」
              </p>

              <p>
                「施工もテキパキとしていて、想像以上にハイセンスな空間に仕上がり、大満足です。」
              </p>

              <p>
                「価格も他社よりかなり良心的で、友人や家族にも紹介しました。」
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
              About Us
            </p>
            <h2 className="text-5xl font-black leading-tight mb-8">
              地域に、
              <br />
              新しい“都”を。
            </h2>

            <div className="space-y-6 text-lg leading-relaxed text-gray-600">
              <p>
                新都建設では、医院建築はもとより、各種店舗や住宅の建築を通して、
                お客様にご満足いただき、地域の新しい街（都）づくりに貢献できるよう努めています。
              </p>

              <p>
                また弊社では設計部門と施工部門を分けており、
                それぞれ別会社として専門的な業務を請け負うことも可能です。
              </p>

              <p>
                医療空間に必要な導線・機能性・デザイン性を総合的に考え、
                開業後の運営まで見据えた空間づくりをご提案します。
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-100 rounded-[28px] h-72" />
            <div className="bg-gray-200 rounded-[28px] h-72 mt-12" />
            <div className="bg-gray-200 rounded-[28px] h-72 -mt-12" />
            <div className="bg-gray-100 rounded-[28px] h-72" />
          </div>
        </div>
      </section>

      {/* Strength */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
              Strength
            </p>
            <h2 className="text-5xl font-black mb-6">新都建設の強み</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "百数十件以上の医院実績",
                text: "クリニック・医院建築を数多く手掛け、診療科目ごとの最適な空間設計をご提案。",
                icon: "🏥",
              },
              {
                title: "デザイン × 機能性",
                text: "ハイセンスでありながら、動線や運営効率まで考えた実用性の高い設計。",
                icon: "✨",
              },
              {
                title: "ワンストップ対応",
                text: "設計・施工・開業サポートまで一貫対応。安心してお任せいただけます。",
                icon: "📐",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-[32px] p-10 shadow-xl border border-gray-100"
              >
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-3xl font-bold mb-5 leading-tight">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Links */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
              Contents
            </p>
            <h2 className="text-5xl font-black">コンテンツ</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "会社概要",
                url: "https://www.shinto-group.jp/about/",
              },
              {
                title: "施工実績",
                url: "https://www.shinto-group.jp/works/",
              },
              {
                title: "医院建築",
                url: "https://www.shinto-group.jp/projects01/",
              },
              {
                title: "店舗設計",
                url: "https://www.shinto-group.jp/projects02/",
              },
              {
                title: "住宅建築",
                url: "https://www.shinto-group.jp/projects03/",
              },
              {
                title: "施工の流れ",
                url: "https://www.shinto-group.jp/flow01/",
              },
              {
                title: "MONOCOTO",
                url: "https://www.shinto-group.jp/monocoto/",
              },
              {
                title: "物件情報",
                url: "https://www.shinto-group.jp/property/",
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.url}
                className="group bg-gray-50 border border-gray-100 rounded-[28px] p-8 hover:bg-gray-900 hover:text-white transition-all duration-300 shadow-md"
              >
                <div className="flex justify-between items-center mb-10">
                  <span className="text-sm tracking-widest uppercase opacity-60">
                    VIEW
                  </span>
                  <span className="group-hover:translate-x-2 transition">
                    →
                  </span>
                </div>

                <h3 className="text-2xl font-bold leading-tight">
                  {item.title}
                </h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 bg-black text-white text-center">
        <div className="max-w-5xl mx-auto">
          <p className="tracking-[0.3em] uppercase text-gray-400 text-sm mb-6">
            Contact
          </p>

          <h2 className="text-6xl font-black leading-tight mb-8">
            理想の医院・店舗づくりを
            <br />
            一緒に。
          </h2>

          <p className="text-xl text-gray-300 leading-relaxed mb-12">
            京都・滋賀・大阪エリアでの医院建築・店舗設計・住宅施工なら、
            新都建設へお気軽にご相談ください。
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="tel:075-802-1212"
              className="bg-white text-black px-10 py-5 rounded-2xl text-xl font-bold shadow-2xl hover:scale-105 transition"
            >
              📞 075-802-1212
            </a>

            <a
              href="https://www.shinto-group.jp/contact/"
              className="border border-white px-10 py-5 rounded-2xl text-xl font-semibold hover:bg-white hover:text-black transition"
            >
              お問い合わせフォーム
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">新都建設</h3>
            <p>京都・滋賀・大阪を中心に医院・店舗・住宅を設計施工。</p>
          </div>

          <div className="space-y-2 text-sm">
            <p>〒京都府京都市</p>
            <p>TEL : 075-802-1212</p>
            <p>© 2026 Shinto Construction</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

