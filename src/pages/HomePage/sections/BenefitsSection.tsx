import { Coins, Radio, Zap, TrendingUp } from 'lucide-react';

const BENEFITS = [
  {
    icon: Coins,
    borderColor: 'border-[#b8860b]',
    accentColor: 'text-[#b8860b]',
    bgColor: 'bg-[#fffbeb]',
    tagBg: 'bg-[#b8860b]',
    title: '50000元奖金池',
    desc: '个人赛前10名、团体赛前三名优胜选手可瓜分5万奖金',
  },
  {
    icon: Radio,
    borderColor: 'border-[#a82020]',
    accentColor: 'text-[#a82020]',
    bgColor: 'bg-[#fef2f2]',
    tagBg: 'bg-[#a82020]',
    title: 'B站直播曝光',
    desc: '赛事期间B站直播全程覆盖，选手高光时刻将被公开传播',
  },
  {
    icon: Zap,
    borderColor: 'border-[#2563eb]',
    accentColor: 'text-[#2563eb]',
    bgColor: 'bg-[#eff6ff]',
    tagBg: 'bg-[#2563eb]',
    title: 'Token Plan资源',
    desc: '可获得相关AI Token资源额度，用于调试代码、生成策略',
  },
  {
    icon: TrendingUp,
    borderColor: 'border-[#7c3aed]',
    accentColor: 'text-[#7c3aed]',
    bgColor: 'bg-[#f5f3ff]',
    tagBg: 'bg-[#7c3aed]',
    title: '高光时刻全网推荐',
    desc: '选手的优秀Agent方案将获得全网曝光，登上榜单、被行业关注',
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="w-full py-4">
      <div className="max-w-[480px] md:max-w-[640px] mx-auto px-4">
        {/* 标题 */}
        <div className="relative bg-white border-2 border-black mb-4">
          <div className="absolute top-0 left-0 w-0 h-0 border-t-[18px] border-t-[#a82020] border-r-[18px] border-r-transparent z-10" />
          <h2 className="font-serif font-black text-lg px-4 pt-5 pb-3">参赛，你能获得什么？</h2>
        </div>

        {/* 权益卡片网格 */}
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 md:gap-4">
          {BENEFITS.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className={`relative bg-white border-2 ${item.borderColor} shadow-[4px_4px_0px_0px_rgba(0_0_0_0.1)] hover:shadow-[6px_6px_0px_0px_rgba(0_0_0_0.15)] transition-shadow`}
              >
                {/* 顶部标签 */}
                <div className={`${item.tagBg} text-white text-xs font-bold px-3 py-1 inline-block`}>
                  {item.title}
                </div>

                <div className="p-3 pt-2">
                  <div className={`flex items-center gap-2 mb-2 ${item.accentColor}`}>
                    <Icon className="size-5" />
                    <span className="font-bold text-sm text-[#111]">{item.title}</span>
                  </div>
                  <p className="text-xs text-[#666] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
