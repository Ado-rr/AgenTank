import { Users, Swords } from 'lucide-react';

export default function ScheduleSection() {
  return (
    <section id="schedule" className="w-full py-4">
      <div className="max-w-[480px] md:max-w-[640px] mx-auto px-4">
        {/* 标题 */}
        <div className="relative bg-white border-2 border-black mb-4">
          <div className="absolute top-0 left-0 w-0 h-0 border-t-[18px] border-t-[#a82020] border-r-[18px] border-r-transparent z-10" />
          <h2 className="font-serif font-black text-lg px-4 pt-5 pb-3">赛制安排</h2>
        </div>

        {/* 双栏赛制 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {/* 个人赛 */}
          <div className="relative bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0_0_0_0.1)] hover:shadow-[6px_6px_0px_0px_rgba(0_0_0_0.15)] transition-shadow">
            <div className="absolute top-0 left-0 w-0 h-0 border-t-[18px] border-t-[#a82020] border-r-[18px] border-r-transparent z-10" />
            <div className="p-4 pt-5">
              <div className="flex items-center gap-2 mb-3">
                <Swords className="size-5 text-[#a82020]" />
                <h3 className="font-serif font-black text-base text-[#a82020]">个人赛（1V1）</h3>
              </div>

              <div className="bg-[#fef2f2] border border-[#fca5a5] px-3 py-2 mb-3 text-center">
                <Users className="inline size-4 mr-1 text-[#a82020]" />
                <span className="text-sm font-bold">目标报名人数：500人</span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="border-l-4 border-[#a82020] pl-3">
                  <div className="font-bold text-[#111]">7.1 - 7.7</div>
                  <div className="text-[#555] text-xs">报名 & 训练阶段</div>
                </div>
                <div className="border-l-4 border-[#a82020] pl-3">
                  <div className="font-bold text-[#111]">7.8 - 7.9</div>
                  <div className="text-[#555] text-xs">正式轮回赛</div>
                </div>
              </div>

              <p className="text-xs text-[#777] mt-3 leading-relaxed">
                选手通过多轮对战累计积分，按最终排名决出优胜者。每轮对战随机匹配对手，考验策略的泛化能力。
              </p>
            </div>
          </div>

          {/* 团体赛 */}
          <div className="relative bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0_0_0_0.1)] hover:shadow-[6px_6px_0px_0px_rgba(0_0_0_0.15)] transition-shadow">
            <div className="absolute top-0 left-0 w-0 h-0 border-t-[18px] border-t-[#2563eb] border-r-[18px] border-r-transparent z-10" />
            <div className="p-4 pt-5">
              <div className="flex items-center gap-2 mb-3">
                <Swords className="size-5 text-[#2563eb]" />
                <h3 className="font-serif font-black text-base text-[#2563eb]">团体赛（3V3）</h3>
              </div>

              <div className="bg-[#eff6ff] border border-[#93c5fd] px-3 py-2 mb-3 text-center">
                <Users className="inline size-4 mr-1 text-[#2563eb]" />
                <span className="text-sm font-bold">目标参赛队伍：100组</span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="border-l-4 border-[#2563eb] pl-3">
                  <div className="font-bold text-[#111]">7.8 - 7.13</div>
                  <div className="text-[#555] text-xs">报名 & 组队阶段</div>
                </div>
                <div className="border-l-4 border-[#2563eb] pl-3">
                  <div className="font-bold text-[#111]">7.14 - 7.15</div>
                  <div className="text-[#555] text-xs">正式轮回赛</div>
                </div>
              </div>

              <p className="text-xs text-[#777] mt-3 leading-relaxed">
                三人组队参赛，团队成员需协作制定战术。队伍坦克需协同作战，考验团队策略配合能力。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
