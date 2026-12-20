export interface ProjectLink {
  label: string;
  shortLabel?: string;
  href: string;
}

export interface ProjectEntry {
  name: string;
  shortName?: string;
  lang: string;
  shortLang?: string;
  cardDescription: string;
  summary: string;
  highlights: string[];
  links: ProjectLink[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    name: 'DarkFlameMaster',
    lang: 'Elixir / Mojo / C11 / Lean 4',
    shortLang: 'Elixir / Mojo / C',
    cardDescription:
      'Mojo-powered Nx.Defn compiler and backend for CPUs and GPUs (Metal, CUDA, ROCm) with fused kernels, 4-bit/8-bit quantization, standalone CPU AOT, and Lean 4 formal proofs.',
    summary:
      'A Mojo-powered Nx.Defn compiler and tensor backend for Elixir, targeting multi-core CPUs and GPUs across Apple Metal, NVIDIA CUDA, and AMD ROCm.',
    highlights: [
      'Fused GPU and CPU kernels for FlashAttention, LayerNorm, RMSNorm, RoPE, SwiGLU, online Cross-Entropy, and 4-bit/8-bit quantized MatMul and MoE gather-matmul.',
      'Standalone zero-Modular-runtime CPU AOT compilation with 64 KiB ELF alignment for 4 KiB and 16 KiB ARM64 Linux hosts.',
      'Custom ~MOJO kernels, DLPack zero-copy tensor interop, GPU buffer donation, and Lean 4 formal proofs for runtime and donation invariants.',
    ],
    links: [
      {
        label: 'github.com/haruno-haru/dark_flame_master',
        shortLabel: 'GitHub',
        href: 'https://github.com/haruno-haru/dark_flame_master',
      },
      {
        label: 'hex.pm/packages/dark_flame_master',
        shortLabel: 'Hex',
        href: 'https://hex.pm/packages/dark_flame_master',
      },
    ],
  },
  {
    name: 'Silico Family',
    shortName: 'Silico',
    lang: 'Erlang / Elixir / Gleam / C11',
    shortLang: 'Erlang / Elixir / Gleam / C',
    cardDescription:
      'Zero-required-dependency BEAM packages (silico_cpu, silico_gpu, silico_npu) for read-only CPU topology and accelerator discovery across Linux and macOS with pure-Erlang parity.',
    summary:
      'A suite of zero-required-dependency BEAM packages for read-only hardware discovery across Linux and macOS, shipping prebuilt C NIFs with strict pure-Erlang parity.',
    highlights: [
      'silico_cpu: CPU topology, heterogeneous core clusters, ISA feature flags (x86_64 AVX/VNNI/AVX-512, ARM64 dotprod/i8mm/bf16, RISC-V), and cgroup-aware core counts.',
      'silico_gpu: Zero-wake read-only GPU discovery across Apple Silicon IOKit, AMD AMDGPU/KFD, NVIDIA, Intel i915/Xe, and ARM64 DRM/Mali/Adreno.',
      'silico_npu: Read-only NPU and accelerator enumeration across Apple ANE, Coral USB, Rockchip RKNPU, Hailo, Qualcomm Hexagon, Intel NPU, and PCIe/VFIO accelerators.',
    ],
    links: [
      {
        label: 'github.com/haruno-haru/silico',
        shortLabel: 'GitHub',
        href: 'https://github.com/haruno-haru/silico',
      },
      {
        label: 'silico_cpu (Hex)',
        shortLabel: 'silico_cpu',
        href: 'https://hex.pm/packages/silico_cpu',
      },
      {
        label: 'silico_gpu (Hex)',
        shortLabel: 'silico_gpu',
        href: 'https://hex.pm/packages/silico_gpu',
      },
      {
        label: 'silico_npu (Hex)',
        shortLabel: 'silico_npu',
        href: 'https://hex.pm/packages/silico_npu',
      },
    ],
  },
];
