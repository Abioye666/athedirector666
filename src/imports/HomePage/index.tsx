import imgImageCostas1 from "./36d88577823473452bedc8e03b9411581a17337a.png";

export default function HomePage() {
  return (
    <div className="bg-white relative size-full" data-name="Home-page">
      <div className="absolute h-[823.425px] left-[-18.26px] top-0 w-[1476.513px]" data-name="image costas 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageCostas1} />
      </div>
      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['GT_Walsheim_Trial:Rg',sans-serif] leading-[100.26000213623047%] left-[64px] mix-blend-hard-light not-italic opacity-77 text-[16px] text-justify text-white top-[64px] tracking-[-0.64px] w-[313px] whitespace-pre-wrap">{`Abioyê, the director, was born in Minas Gerais and is a                 designer specializing in brand strategy, art direction, and product design.`}</p>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['GT_Walsheim_Trial:Rg',sans-serif] justify-center leading-[0] left-[64px] not-italic text-[16px] text-justify text-white top-[700px] tracking-[-0.64px] w-[46.523px]">
        <p className="leading-[normal]">Work</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['GT_Walsheim_Trial:Rg',sans-serif] justify-center leading-[0] left-[64px] not-italic text-[16px] text-justify text-white top-[722px] tracking-[-0.64px] w-[51.934px]">
        <p className="leading-[normal]">About</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['GT_Walsheim_Trial:Rg',sans-serif] h-[24px] justify-center leading-[0] left-[64px] not-italic text-[16px] text-justify text-white top-[747px] tracking-[-0.64px] w-[87.783px]">
        <p className="leading-[normal]">Instagram</p>
      </div>
    </div>
  );
}