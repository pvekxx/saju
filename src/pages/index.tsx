import MainText from "@/components/MainText";
import Motion from "@/components/Motion";
import SajuTable from "@/components/SajuTable";
import SajuText from "@/components/SajuText";
import { CellInput } from "@/components/sajutypes";
import { StaggerContainer, StaggerItem } from "@/components/Stagger";
import Image from "next/image";

export default function Home() {
  const data: CellInput[][] = [
    // 1행
    [
      { kind: "label", value: "", sub: "" },
      { kind: "text", value: "時" },
      { kind: "text", value: "日" },
      { kind: "text", value: "月" },
      { kind: "text", value: "年" },
    ],
    // 2행
    [
      { kind: "label", value: "ㅇㅇ", sub: "(십성)" },
      { kind: "text", value: "ㅇㅇ", sub: "상관" },
      { kind: "text", value: "ㅇㅇ", sub: "비견" },
      { kind: "text", value: "ㅇㅇ", sub: "상관" },
      { kind: "text", value: "ㅇㅇ", sub: "상관" },
    ],
    // 3행: 천간(타일)
    [
      { kind: "label", value: "ㅇㅇ", sub: "(천간)" },
      { kind: "tile", title: "임", value: "王", sub: "ㅇㅇ", color: "#000000" },
      { kind: "tile", title: "정", value: "丁", sub: "ㅇㅇ", color: "#bf0000" },
      { kind: "tile", title: "계", value: "癸", sub: "ㅇㅇ", color: "#000000" },
      { kind: "tile", title: "계", value: "癸", sub: "ㅇㅇ", color: "#000000" },
    ],
    // 4행: 지지(타일)
    [
      { kind: "label", value: "ㅇㅇ", sub: "(지지)" },
      { kind: "tile", title: "임", value: "寅", sub: "ㅇㅇ", color: "#008b9d" },
      { kind: "tile", title: "사", value: "巳", sub: "ㅇㅇ", color: "#bf0000" },
      { kind: "tile", title: "해", value: "亥", sub: "ㅇㅇ", color: "#000000" },
      { kind: "tile", title: "유", value: "酉", sub: "ㅇㅇ", color: "#FFFFFF" },
    ],
    // 5행~
    [
      { kind: "label", value: "ㅇㅇ", sub: "(십성)" },
      { kind: "text", value: "ㅇㅇ", sub: "비견" },
      { kind: "text", value: "ㅇㅇ", sub: "겁재" },
      { kind: "text", value: "ㅇㅇ", sub: "식신" },
      { kind: "text", value: "ㅇㅇ", sub: "편재" },
    ],
    [
      { kind: "label", value: "ㅇㅇㅇㅇ", sub: "(십이운성)" },
      { kind: "text", value: "ㅇ", sub: "사" },
      { kind: "text", value: "ㅇㅇ", sub: "제왕" },
      { kind: "text", value: "ㅇ", sub: "태" },
      { kind: "text", value: "ㅇㅇ", sub: "장생" },
    ],
    [
      { kind: "label", value: "ㅇㅇㅇㅇ", sub: "(십이신살)" },
      { kind: "text", value: "ㅇㅇ", sub: "겁살" },
      { kind: "text", value: "ㅇㅇ", sub: "지살" },
      { kind: "text", value: "ㅇㅇㅇ", sub: "역마살" },
      { kind: "text", value: "ㅇㅇㅇ", sub: "장성살" },
    ],
    [
      { kind: "label", value: "ㅇㅇ", sub: "(귀인)" },
      { kind: "list", items: [], emptyText: "(없음)" },
      { kind: "list", items: [], emptyText: "(없음)" },
      { kind: "list", items: [{ main: "ㅇㅇ", sub: "천을귀인" }] },
      {
        kind: "list", items: [
          { main: "ㅇㅇ", sub: "천을귀인" },
          { main: "ㅇㅇ", sub: "태극귀인" },
          { main: "ㅇㅇ", sub: "문창귀인" },
        ]
      },
    ],
  ];


  return (
    <main className="bg-white">
      <div className=" mx-auto w-full max-w-md bg-neutral-100">

        {/* 상단컷 */}
        <div className="relative">
          {/* 배경 */}
          <Image src={"/images/bg.png"} alt="배경" width={1125} height={1956}
            sizes="(max-width: 448px) 100vw, 448px"
            className="w-full" priority></Image>
          {/* 배경레이어1 */}
          <Image src={"/images/bgleft.png"} alt="배경레이어1" width={827} height={1070}
            sizes="(max-width: 448px) 75vw, 336px"
            className="absolute left-0 bottom-0 w-[75%]" priority></Image>
          {/* 배경레이어2 */}
          <Image src={"/images/bgright.png"} alt="배경레이어2" width={1125} height={998}
            sizes="(max-width: 448px) 100vw, 448px"
            className="absolute right-0 bottom-0 w-full" priority></Image>
          {/* 한자 상단 */}
          <Image src={"/images/chtop.png"} alt="한자 상단" width={1125} height={1016}
            sizes="(max-width: 448px) 100vw, 448px"
            className="absolute top-0 w-full" priority></Image>
          {/* 한자 하단 */}
          <Image src={"/images/chbottom.png"} alt="한자 하단" width={1125} height={882}
            sizes="(max-width: 448px) 100vw, 448px"
            className="absolute bottom-0 w-full" priority></Image>
          {/* 상단 그라데이션 */}
          <Image src={"/images/blackgd.png"} alt="상단 그라데이션" width={1125} height={783}
            sizes="(max-width: 448px) 100vw, 448px"
            className="absolute top-0 w-full z-10" priority></Image>
          {/* 하단 그라데이션 */}
          <Image src={"/images/whitegd.png"} alt="하단 그라데이션" width={1125} height={585}
            sizes="(max-width: 448px) 100vw, 448px"
            className="absolute bottom-0 w-full z-10" priority></Image>
          {/* 캐릭터 */}
          <Image src={"/images/char.png"} alt="캐릭터" width={894} height={1326}
            sizes="(max-width: 448px) 80vw, 358px"
            className="absolute bottom-0 right-0 w-[80%]"></Image>
          {/* 상단 금띠 컨테이너*/}
          <div className="absolute top-[12%] left-[50%] -translate-x-[50%] w-[42%] z-20 flex flex-col gap-[clamp(4px,1.8vw,8px)]">
            <StaggerContainer>
              <StaggerItem><MainText className="text-[clamp(14px,5.36vw,24px)]">제 1장</MainText></StaggerItem>
              <StaggerItem><Image src={"/images/goldline.png"} alt="금색라인" width={471} height={60} sizes=""></Image></StaggerItem>
              <StaggerItem><MainText className="text-[clamp(14px,5.36vw,24px)]">나의 사주 팔자</MainText></StaggerItem>
            </StaggerContainer>
          </div>
        </div>

        {/* 중간 컨테이너1 */}
        <div className="relative aspect-[448/148] ">
          {/* 말풍선 위치 */}
          <div className="absolute bottom-0 left-0 z-10 w-[70%]">
            <Motion>
              {/* 말풍선 이미지 */}
              <div className="relative">
                <Image src={"/images/bubble.png"} alt="말풍선" width={769} height={540} sizes=""></Image>
                {/* 텍스트 */}
                <div className="absolute flex items-center justify-center"
                  style={{
                    top: "12%",
                    right: "0%",
                    bottom: "0%",
                    left: "0%",
                  }}
                >
                  <div className=" text-black text-[clamp(10px,4vw,18px)]">
                    <MainText>이제 본격적으로</MainText>
                    <MainText>ㅇㅇ님의 사주팔자를</MainText>
                    <MainText>분석해볼 차례네요.</MainText>
                  </div>
                </div>
              </div>
            </Motion>
          </div>
        </div>

        {/* 슥슥 컨테이너 */}
        <div className="relative aspect-[1000/855] w-[94%]">
          <Image src={"/images/seukseukleft.png"} alt="" width={459} height={360}
            className="absolute left-0 bottom-[14%] w-[45%]"></Image>
          <Motion>
            <Image src={"/images/seukseuk.png"} alt="" width={267} height={202}
              className="absolute translate-y-[14%] right-[23%] w-[30%] z-10"></Image>
            <Image src={"/images/seukseukimage.jpg"} alt="" width={360} height={855}
              className="absolute top-0 right-0 w-[36%]"></Image>
          </Motion>
        </div>

        <div className="relative">
          <div className=" aspect-[448/48]"></div>
          <div className="relative">
            <Image src={"/images/saju.png"} alt="" width={1125} height={918}></Image>
            <Image src={"/images/sajuwhitegd.png"} alt="" width={1125} height={918}
              className="absolute bottom-0"></Image>
          </div>

          {/* 말풍선 위치 */}
          <div className="absolute top-[-24%] w-[75%]">
            <Motion>
              {/* 말풍선 이미지 */}
              <div className="relative">
                <Image src={"/images/sajububble.png"} alt="" width={1125} height={918}></Image>
                {/* 텍스트 */}
                <div className="absolute flex items-center justify-center"
                  style={{
                    top: "-12%",
                    right: "0%",
                    bottom: "0%",
                    left: "0%",
                  }}
                >
                  <div className=" text-black text-[clamp(10px,4vw,18px)]">
                    <MainText>제가 ㅇㅇ님의 사주를</MainText>
                    <MainText>보기 쉽게 표로 정리했어요</MainText>
                  </div>
                </div>
              </div>
            </Motion>
          </div>
        </div>




        {/* 사주표 */}
        <Motion>
          <div className="flex justify-center -translate-y-[3%]">
            <div className="w-[94%] border-4 border-[#1A2F49] flex flex-col bg-[#F5F3EC]">
              <div className="flex">
                <div className="w-[2%] aspect-square border-r border-b-1 border-[#2B557E] "></div>
                <div className="flex-1 border-b border-[#2B557E] "></div>
                <div className="w-[2%] aspect-square border-l border-b border-[#2B557E] "></div>
              </div>

              <div className="flex">
                <div className="w-[2%] border-r border-[#2B557E]"></div>
                {/* 중앙 칸 */}
                <div className="flex-1 py-8 flex flex-col gap-5">
                  <div className=" text-black relative flex flex-col">
                    <Image src={"/images/gridleft.png"} alt="" width={168} height={114} className="absolute left-0 w-[18%] top-[8%]"></Image>
                    <SajuText className="text-[clamp(10px,4vw,18px)]">김로켓님의 사주</SajuText>
                    <SajuText className="text-[clamp(14px,5.36vw,24px)] font-semibold">1980년 8월 27일 08:10</SajuText>
                    <Image src={"/images/gridright.png"} alt="" width={168} height={114} className="absolute right-0 w-[18%] top-[-30%]"></Image>
                  </div>
                  <SajuTable
                    data={data}
                    maskRects={[
                      { rowStart: 1, rowEnd: 7, colStart: 1, colEnd: 4, className: "bg-white" },
                    ]}
                    thinV={[2, 3, 4]}
                    thinH={[3]}
                    thinClass="border-gray-300"
                  />
                </div>
                <div className="w-[2%] border-l border-[#2B557E]"></div>
              </div>

              <div className="flex">
                <div className="w-[2%] aspect-square border-r border-t border-[#2B557E] "></div>
                <div className="flex-1 border-t border-[#2B557E] "></div>
                <div className="w-[2%] aspect-square border-l border-t border-[#2B557E] "></div>
              </div>
            </div>

          </div>
        </Motion>
      </div>
    </main >
  );
}

// rename