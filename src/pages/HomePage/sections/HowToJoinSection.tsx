import { Image } from '@/components/ui/image';

const TANK_ICON = '/spark/app/app_179f7bh93vs/runtime/api/v1/storage/object/bucket_aadkjdqs3kkmu_static/static%2Faadkjc3tfhygw_ve_miaoda';

const STEPS = [
  {
    num: '01',
    title: '创建坦克',
    desc: '进入AgenTank平台完成报名，生成专属参赛坦克',
  },
  {
    num: '02',
    title: '配置策略',
    desc: '编写战斗逻辑或借助工具生成代码，配套规则说明、API文档辅助选手上手',
  },
  {
    num: '03',
    title: '提交对战',
    desc: '提交参赛方案进入实时战场，和其他选手展开实时对抗',
  },
];

export default function HowToJoinSection() {
  return (
    <section id="how-to-join" className="w-full py-4">
      <div className="max-w-[480px] md:max-w-[640px] mx-auto px-4">
        {/* 标题 */}
        <div className="relative bg-white border-2 border-black mb-4">
          <div className="absolute top-0 left-0 w-0 h-0 border-t-[18px] border-t-[#a82020] border-r-[18px] border-r-transparent z-10" />
          <h2 className="font-serif font-black text-lg px-4 pt-5 pb-3">如何参加比赛？</h2>
        </div>

        {/* 三步流程 */}
        <div className="space-y-4">
          {STEPS.map((step, i) => (
            <div key={i} className="relative bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0_0_0_0.1)] hover:shadow-[6px_6px_0px_0px_rgba(0_0_0_0.15)] transition-shadow">
              <div className="absolute top-0 left-0 w-0 h-0 border-t-[18px] border-t-[#a82020] border-r-[18px] border-r-transparent z-10" />
              <div className="p-4 pt-5 flex items-start gap-4">
                {/* 图标 */}
                <div className="border-2 border-black bg-[#f8f0dc] p-2 shrink-0">
                  <Image
                    src={TANK_ICON}
                    alt={step.title}
                    className="w-12 h-12 object-contain [image-rendering:pixelated]"
                  />
                </div>

                {/* 内容 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-black text-xl text-[#a82020] font-serif">{step.num}</span>
                    <span className="font-bold text-base text-[#111]">{step.title}</span>
                  </div>
                  <p className="text-sm text-[#555] leading-relaxed">{step.desc}</p>
                </div>
              </div>

              {/* 箭头连接 */}
              {i < STEPS.length - 1 && (
                <div className="flex justify-center pb-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" className="text-[#a82020]">
                    <polygon points="12,18 4,8 20,8" fill="currentColor" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 底部提示 */}
        <p className="text-xs text-[#999] text-center mt-3">
          更详细的选手操作手册和攻略以社区公示为准
        </p>
      </div>
    </section>
  );
}
