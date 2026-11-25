import { Terminal, Monitor, Laptop, type LucideIcon } from "lucide-react";

export type OSKey = "linux" | "windows" | "mac";


export const DATA: Record<OSKey, {
    label: string;
    icon: LucideIcon;
    accent: string;
    border: string;
    prosPortuguese: string[];
    prosEnglish: string[];
    consPortuguese: string[];
    consEnglish: string[];
}> = {
    linux: {
        label: "Linux",
        icon: Terminal,
        accent: "text-red-700",
        border: "border-red-700",
        prosPortuguese: [
            "Código aberto e totalmente gratuito",
            "Customização profunda do sistema",
            "Ótimo desempenho em hardware modesto",
            "Ambiente natural para desenvolvimento e servidores",
        ],
        consPortuguese: [
            "Curva de aprendizado maior para iniciantes",
            "Compatibilidade limitada com alguns softwares proprietários",
            "Suporte de drivers pode variar entre distribuições",
        ],
        prosEnglish: [
            "Open source and completely free",
            "Deep system customization",
            "Excellent performance on modest hardware",
            "Natural environment for development and servers",
        ],
        consEnglish: [
            "Steeper learning curve for beginners",
            "Limited compatibility with some proprietary software",
            "Driver support may vary between distributions",
        ],
    },
    windows: {
        label: "Windows",
        icon: Monitor,
        accent: "text-blue-600",
        border: "border-blue-600",
        prosPortuguese: [
            "Maior compatibilidade com softwares e jogos",
            "Interface familiar para a maioria dos usuários",
            "Suporte amplo de fabricantes de hardware",
            "Boa integração com ambientes corporativos",
        ],
        consPortuguese: [
            "Mais visado por vírus e malware",
            "Atualizações do sistema podem ser intrusivas",
            "Licença paga para uso completo",
        ],
        prosEnglish: [
            "Greater compatibility with software and games",
            "Familiar interface for most users",
            "Broad support from hardware manufacturers",
            "Good integration with corporate environments",
        ],
        consEnglish: [
            "More frequently targeted by viruses and malware",
            "System updates can be intrusive",
            "Paid license for full use",
        ],
    },
    mac: {
        label: "macOS",
        icon: Laptop,
        accent: "text-emerald-700",
        border: "border-emerald-700",
        prosPortuguese: [
            "Integração sólida entre hardware e software",
            "Referência em produção de áudio e vídeo",
            "Ecossistema conectado com outros dispositivos",
            "Estabilidade e consistência visual",
        ],
        consPortuguese: [
            "Preço elevado do hardware",
            "Pouca flexibilidade para customização",
            "Upgrade de peças limitado na maioria dos modelos",
        ],
        prosEnglish: [
            "Strong hardware and software integration",
            "A reference for audio and video production",
            "Connected ecosystem with other devices",
            "Stability and visual consistency",
        ],
        consEnglish: [
            "High hardware cost",
            "Limited flexibility for customization",
            "Limited hardware upgrades on most models",
        ],
    },
};
