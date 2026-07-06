import { Image } from '@/components/ui/image';
import { Star } from 'lucide-react';

const BATTLEFIELD = 'https://aka.doubaocdn.com/s/UHfI1wiVQp';

const FEATURES = [
  {
    title: '实时Coding',
    desc: '根据战场状态即时生成和修改策略代码',
  },
  {
    title: '环境遍历',
    desc: '遍历地图、地形变动，规则实时快速迭代',
  },
  {
    title: '对抗决赛',
    desc: '面对其他选手Agent的实时干扰输出最优判断',
  },
  {
    title: '变源重塑',
    desc: '在有限条件下分配注意力和行动力',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-4">
      <div className="max-w-[480px] md:max-w-[640px] mx-auto px-4">
        {/* 卡片容器 */}
        <div className="relative bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0_0_0_0.1)]">
          {/* 红色三角装饰 */}
          <div className="absolute top-0 left-0 w-0 h-0 border-t-[18px] border-t-[#a82020] border-r-[18px] border-r-transparent z-10" />

          <div className="p-4 pt-5">
            {/* 标题 */}
            <h2 className="font-serif font-black text-lg mb-3">
              什么是<span className="bg-gradient-to-r from-[#ec4899] to-[#8b5cf6] text-transparent bg-clip-text">AgenTank</span>？
            </h2>

            {/* 说明文案 */}
            <p className="text-[#333] text-sm leading-relaxed mb-4">
              AgenTank 是一款AI原生的坦克对战游戏：选手需要通过Agent编写
              JavaScript战斗策略，让坦克在战场中自主行动，实时对战其他选手的坦克。
            </p>

            {/* 战场预览图 */}
            <div className="border-2 border-black mb-4">
              <Image
                src={BATTLEFIELD}
                alt="像素战场预览"
                className="w-full aspect-[16/9] object-cover [image-rendering:pixelated]"
              />
            </div>

            {/* 特色列表 */}
            <div className="space-y-2.5">
              {FEATURES.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Star className="size-4 shrink-0 mt-0.5 text-[#a82020] fill-[#a82020]" />
                  <div>
                    <span className="font-bold text-sm text-[#111]">{item.title}：</span>
                    <span className="text-sm text-[#444]">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
