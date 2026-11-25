import { type OSKey } from "./dataOS";

export type ArvoreGenealogica = {
    raiz: string;
    troncosPrincipais: {
        nome: string;
        gerenciadorPacotes: string;
        filhos: { nome: string; perfil: string }[];
    }[];
};

export type OsDetails = {
    nome: string;
    filosofiaCriador: string;
    historiaDetalhada: string;
    arvoreGenealogica?: ArvoreGenealogica;
    versoes?: string[];
    modusOperandi: string;
    linguagem: string;
    kernel: string;
    fontes: string[];
};

// Versão Português
export const linuxInfoPortuguese: OsDetails = {
    nome: "Linux",
    filosofiaCriador: "Linus Torvalds criou o kernel com um foco pragmático: construir algo altamente funcional e eficiente que atendesse às suas necessidades imediatas de hardware. Posteriormente, aliado à filosofia de Richard Stallman (GNU), o Linux se tornou o maior símbolo de Software Livre e colaboração global, defendendo que o código-fonte deve ser público, modificável e livre para qualquer pessoa usar ou distribuir.",
    historiaDetalhada: "Em 25 de agosto de 1991, o estudante finlandês Linus Torvalds anunciou em uma lista de discussão que estava desenvolvendo um sistema operacional livre, 'apenas um hobby, que não seria grande e profissional como o GNU'. Ele uniu seu kernel aos utilitários desenvolvidos pelo projeto GNU de Richard Stallman. O sistema ganhou força avassaladora por ser gratuito e robusto, tornando-se o coração da infraestrutura moderna da internet, de supercomputadores, servidores e dispositivos móveis (Android).",
    arvoreGenealogica: {
        raiz: "Linux Kernel (1991)",
        troncosPrincipais: [
            {
                nome: "Família Debian (Foco em Estabilidade)",
                gerenciadorPacotes: "APT / .deb",
                filhos: [
                    { nome: "Debian OS", perfil: "A rocha mãe, focado em estabilidade absoluta e servidores." },
                    { nome: "Ubuntu", perfil: "Criado pela Canonical para trazer facilidade de uso e popularizar o desktop." },
                    { nome: "Linux Mint", perfil: "Derivado do Ubuntu, focado em uma interface familiar para ex-usuários de Windows." },
                    { nome: "Kali Linux", perfil: "Derivado do Debian, especializado em testes de penetração e segurança cibernética." }
                ]
            },
            {
                nome: "Família Red Hat (Foco Corporativo e Empresarial)",
                gerenciadorPacotes: "DNF / RPM",
                filhos: [
                    { nome: "RHEL (Red Hat Enterprise Linux)", perfil: "O padrão corporativo pago para grandes servidores mundiais." },
                    { nome: "Fedora", perfil: "O laboratório de inovações e tecnologias de ponta da Red Hat." },
                    { nome: "Rocky Linux / AlmaLinux", perfil: "Clones estáveis, gratuitos e de nível empresarial criados para substituir o CentOS clássico." }
                ]
            },
            {
                nome: "Família Arch Linux (Foco em Faça Você Mesmo / DIY)",
                gerenciadorPacotes: "Pacman",
                filhos: [
                    { nome: "Arch Linux", perfil: "Minimalista e Rolling Release. Você instala o sistema a partir de uma tela preta, peça por peça." },
                    { nome: "Manjaro", perfil: "Facilita o ecossistema Arch, trazendo instalador gráfico e maior estabilidade de pacotes." },
                    { nome: "EndeavourOS", perfil: "A experiência mais próxima do Arch puro, mas com uma interface amigável de instalação." }
                ]
            },
            {
                nome: "Família Slackware & Gentoo (Os Tradicionais de Alto Desempenho)",
                gerenciadorPacotes: "Portage / Netpkg",
                filhos: [
                    { nome: "Slackware", perfil: "A distribuição em atividade mais antiga do mundo, mantendo a estrutura pura do UNIX original." },
                    { nome: "Gentoo", perfil: "Focado em usuários avançados, onde absolutamente todo o sistema e programas são compilados do zero na máquina." }
                ]
            }
        ]
    },
    modusOperandi: "Baseia-se rigidamente na filosofia Unix: 'Cada programa faz apenas uma coisa e a faz de forma excelente'. Funciona de maneira modular e preemptiva através de pipelines (onde a saída de um programa alimenta a entrada do próximo). Dá controle irrestrito ao usuário root sobre todos os aspectos do hardware.",
    linguagem: "Escrito majoritariamente em C (cerca de 95%) e Assembly.",
    kernel: "Monolítico. Todo o gerenciamento de processos, memória, sistemas de arquivos e os drivers rodam no mesmo espaço de privilégio máximo do hardware para máxima performance.",
    fontes: [
        "The Linux Kernel Archives (kernel.org)",
        "GNU Project Official (gnu.org)",
        "DistroWatch - Linux Distribution Timeline History",
        "The Linux Foundation Education Center"
    ]
};

export const windowsInfoPortuguese: OsDetails = {
    nome: "Microsoft Windows",
    filosofiaCriador: "Bill Gates e Paul Allen enxergaram o computador como um produto de massa. Sua filosofia primordial era: 'Um computador em cada mesa e em cada casa'. O foco do Windows sempre foi a acessibilidade comercial através de interfaces amigáveis, máxima compatibilidade com qualquer peça de hardware do mercado (Plug and Play) e proteção intransigente da retrocompatibilidade (garantir que programas corporativos criados há décadas ainda rodem hoje).",
    historiaDetalhada: "Nascido em 1985 como uma mera interface gráfica rodando sobre o sistema MS-DOS, o Windows era limitado. O grande salto ocorreu em 1993 com o projeto revolucionário do Windows NT (New Technology), liderado pelo engenheiro Dave Cutler. O NT abandonou as amarras do DOS e criou um sistema operacional real, seguro, multiusuário e de 32 bits. Essa base robusta pavimentou o domínio comercial esmagador do Windows XP, 7, 10 e do atual Windows 11.",
    versoes: [
        "Era MS-DOS (16-bits): Windows 1.0, 2.0, 3.1.",
        "Era Híbrida DOS/NT (9x): Windows 95, Windows 98, Windows ME.",
        "Era NT Pura (Moderna): Windows 2000, Windows XP, Windows Vista, Windows 7, Windows 8, Windows 10, Windows 11.",
        "Servidores: Linha Windows Server (2012 a 2025/2026)."
    ],
    modusOperandi: "Opera com prioridade focada no subsistema gráfico e na facilidade de uso do usuário através do Windows Shell (Explorer). Gerencia permissões através do complexo sistema do Registro do Windows (onde centraliza todas as configurações do SO) e utiliza gerenciamento de memória preemptivo com forte isolamento de processos.",
    linguagem: "Desenvolvido essencialmente em C e C++, com subsistemas críticos escritos em Assembly.",
    kernel: "Híbrido. Isola partes do sistema no espaço do usuário para proteger a estabilidade contra falhas (conceito de microkernel), mas mantém subsistemas cruciais de alta velocidade (como a pilha gráfica e drivers críticos) rodando direto no espaço do kernel para evitar lentidões.",
    fontes: [
        "Microsoft Learn - Windows Architecture Documentation",
        "Mark Russinovich - Windows Internals Series (Microsoft Press)",
        "Dave Cutler Legacy & The History of Windows NT Project"
    ]
};

export const macosInfoPortuguese: OsDetails = {
    nome: "macOS",
    filosofiaCriador: "Steve Jobs acreditava na intersecção entre a tecnologia e as ciências humanas. A filosofia da Apple é a do controle total da experiência de ponta a ponta: o mesmo ecossistema fecha o ciclo desenvolvendo o hardware, o design e o software de forma proprietária. A premissa central é: 'Simplesmente funciona' (It just works), priorizando o design minimalista, a estética visual impecável, a fluidez operacional e a blindagem contra interferências técnicas do usuário.",
    historiaDetalhada: "Lançado em 1984 como Macintosh System Software, revolucionou ao popularizar a interface gráfica e o mouse. Porém, no fim dos anos 90, o sistema clássico estava obsoleto. A salvação veio em 1997 com o retorno de Steve Jobs e a compra da sua empresa NeXT. O sistema operacional da NeXT (o NeXTSTEP) possuía uma base UNIX extremamente robusta. Essa tecnologia foi fundida com o legado da Apple, gerando em 2001 o revolucionário Mac OS X Cheetah, que evoluiu até os sistemas atuais otimizados para os processadores Apple Silicon.",
    versoes: [
        "Era Clássica: System 1 ao 7, Copland (nunca lançado), Mac OS 8 e Mac OS 9.",
        "Era Grandes Felinos (Mac OS X): Cheetah, Jaguar, Panther, Tiger, Leopard, Snow Leopard, Lion, Mountain Lion.",
        "Era Pontos Turísticos da Califórnia (macOS): Mavericks, Yosemite, El Capitan, Mojave, Catalina, Big Sur, Monterey, Ventura, Sonoma, Sequoia.",
        "Arquiteturas de Transição Histórica: PowerPC -> Intel x86 -> Apple Silicon (ARM)."
    ],
    modusOperandi: "Funciona de forma integrada ao hardware proprietário. O sistema impõe restrições severas de segurança de arquivos por padrão (via System Integrity Protection) e prioriza animações de tela fluidas que acompanham a taxa de atualização física do monitor. É amplamente otimizado para o ecossistema Apple (como iCloud, AirDrop e continuidade com iPhone).",
    linguagem: "O núcleo essencial usa C e C++. As camadas superficiais de interface, animações e o framework Cocoa são escritos em Objective-C e na moderna linguagem Swift.",
    kernel: "Híbrido (XNU - 'X is Not Unix'). É composto por uma arquitetura única que envelopa o microkernel Mach (responsável por gerenciar as threads do processador e troca de mensagens de baixo nível) junto a partes substanciais do sistema operacional de código aberto FreeBSD (que lida com os sistemas de arquivos, permissões padrão Unix e conexões de redes).",
    fontes: [
        "Apple Developer - Kernel Programming Guide",
        "Amit Singh - Mac OS X Internals: A Systems Approach",
        "Darwin Open Source Repository (apple.com)"
    ]
};

// Versão Inglês

export const linuxInfoEnglish: OsDetails = {
    nome: "Linux",
    filosofiaCriador: "Linus Torvalds created the kernel with a pragmatic focus: building something highly functional and efficient that would meet his immediate hardware needs. Later, combined with Richard Stallman’s GNU philosophy, Linux became one of the greatest symbols of Free Software and global collaboration, advocating that source code should be public, modifiable, and free for anyone to use or distribute.",
    historiaDetalhada: "On August 25, 1991, Finnish student Linus Torvalds announced on a discussion list that he was developing a free operating system, 'just a hobby, which would not be big and professional like GNU'. He combined his kernel with the utilities developed by Richard Stallman’s GNU Project. The system gained tremendous momentum because it was free and robust, becoming the heart of modern internet infrastructure, supercomputers, servers, and mobile devices (Android).",
    arvoreGenealogica: {
        raiz: "Linux Kernel (1991)",
        troncosPrincipais: [
            {
                nome: "Debian Family (Focus on Stability)",
                gerenciadorPacotes: "APT / .deb",
                filhos: [
                    { nome: "Debian OS", perfil: "The foundational distribution, focused on absolute stability and servers." },
                    { nome: "Ubuntu", perfil: "Created by Canonical to improve ease of use and popularize Linux on the desktop." },
                    { nome: "Linux Mint", perfil: "Derived from Ubuntu, focused on a familiar interface for former Windows users." },
                    { nome: "Kali Linux", perfil: "Derived from Debian, specialized in penetration testing and cybersecurity." }
                ]
            },
            {
                nome: "Red Hat Family (Corporate and Enterprise Focus)",
                gerenciadorPacotes: "DNF / RPM",
                filhos: [
                    { nome: "RHEL (Red Hat Enterprise Linux)", perfil: "The paid enterprise standard for large-scale servers worldwide." },
                    { nome: "Fedora", perfil: "Red Hat's laboratory for innovations and cutting-edge technologies." },
                    { nome: "Rocky Linux / AlmaLinux", perfil: "Stable, free, enterprise-grade clones created to replace classic CentOS." }
                ]
            },
            {
                nome: "Arch Linux Family (Do-It-Yourself / DIY Focus)",
                gerenciadorPacotes: "Pacman",
                filhos: [
                    { nome: "Arch Linux", perfil: "Minimalist and Rolling Release. You install the system from a blank terminal, piece by piece." },
                    { nome: "Manjaro", perfil: "Simplifies the Arch ecosystem by providing a graphical installer and greater package stability." },
                    { nome: "EndeavourOS", perfil: "The experience closest to pure Arch, but with a user-friendly installation interface." }
                ]
            },
            {
                nome: "Slackware & Gentoo Family (Traditional High-Performance Systems)",
                gerenciadorPacotes: "Portage / Netpkg",
                filhos: [
                    { nome: "Slackware", perfil: "The oldest active distribution in the world, preserving the original UNIX structure." },
                    { nome: "Gentoo", perfil: "Focused on advanced users, where the entire system and its programs are compiled from scratch on the machine." }
                ]
            }
        ]
    },
    modusOperandi: "It is strictly based on the Unix philosophy: 'Each program does one thing and does it exceptionally well'. It operates in a modular and preemptive manner through pipelines (where the output of one program feeds the input of the next). It gives the root user unrestricted control over all aspects of the hardware.",
    linguagem: "Written primarily in C (about 95%) and Assembly.",
    kernel: "Monolithic. Process management, memory management, file systems, and drivers all run in the same highest-privilege hardware space for maximum performance.",
    fontes: [
        "The Linux Kernel Archives (kernel.org)",
        "GNU Project Official (gnu.org)",
        "DistroWatch - Linux Distribution Timeline History",
        "The Linux Foundation Education Center"
    ]
};

export const windowsInfoEnglish: OsDetails = {
    nome: "Microsoft Windows",
    filosofiaCriador: "Bill Gates and Paul Allen viewed the computer as a mass-market product. Their primary philosophy was: 'A computer on every desk and in every home'. Windows has always focused on commercial accessibility through user-friendly interfaces, maximum compatibility with hardware on the market (Plug and Play), and strong backward compatibility (ensuring that corporate programs created decades ago can still run today).",
    historiaDetalhada: "Born in 1985 as a simple graphical interface running on MS-DOS, Windows was limited. The major leap came in 1993 with the revolutionary Windows NT (New Technology) project, led by engineer Dave Cutler. NT broke away from DOS and created a real, secure, multi-user 32-bit operating system. This robust foundation paved the way for the commercial dominance of Windows XP, 7, 10, and the current Windows 11.",
    versoes: [
        "MS-DOS Era (16-bit): Windows 1.0, 2.0, 3.1.",
        "Hybrid DOS/NT Era (9x): Windows 95, Windows 98, Windows ME.",
        "Pure NT Era (Modern): Windows 2000, Windows XP, Windows Vista, Windows 7, Windows 8, Windows 10, Windows 11.",
        "Servers: Windows Server line (2012 to 2025/2026)."
    ],
    modusOperandi: "It operates with a strong focus on the graphical subsystem and user-friendliness through the Windows Shell (Explorer). It manages permissions through the complex Windows Registry system (which centralizes all OS settings) and uses preemptive memory management with strong process isolation.",
    linguagem: "Developed primarily in C and C++, with critical subsystems written in Assembly.",
    kernel: "Hybrid. It isolates parts of the system in user space to protect stability against failures (a microkernel concept), but keeps crucial high-speed subsystems (such as the graphics stack and critical drivers) running directly in kernel space to avoid slowdowns.",
    fontes: [
        "Microsoft Learn - Windows Architecture Documentation",
        "Mark Russinovich - Windows Internals Series (Microsoft Press)",
        "Dave Cutler Legacy & The History of Windows NT Project"
    ]
};

export const macosInfoEnglish: OsDetails = {
    nome: "macOS",
    filosofiaCriador: "Steve Jobs believed in the intersection between technology and the humanities. Apple's philosophy is one of total control of the end-to-end experience: the same ecosystem closes the loop by developing the hardware, design, and software as proprietary components. The central premise is: 'It just works', prioritizing minimalist design, polished visual aesthetics, operational fluidity, and protection against technical interference from the user.",
    historiaDetalhada: "Released in 1984 as Macintosh System Software, it revolutionized personal computing by popularizing the graphical interface and mouse. However, by the late 1990s, the classic system had become obsolete. The solution came in 1997 with Steve Jobs' return and Apple's acquisition of his company NeXT. NeXT's operating system (NeXTSTEP) had an extremely robust UNIX foundation. This technology was merged with Apple's legacy, producing the revolutionary Mac OS X Cheetah in 2001, which evolved into today's systems optimized for Apple Silicon processors.",
    versoes: [
        "Classic Era: System 1 through 7, Copland (never released), Mac OS 8, and Mac OS 9.",
        "Big Cats Era (Mac OS X): Cheetah, Jaguar, Panther, Tiger, Leopard, Snow Leopard, Lion, Mountain Lion.",
        "California Landmarks Era (macOS): Mavericks, Yosemite, El Capitan, Mojave, Catalina, Big Sur, Monterey, Ventura, Sonoma, Sequoia.",
        "Historical Architecture Transitions: PowerPC -> Intel x86 -> Apple Silicon (ARM)."
    ],
    modusOperandi: "It operates in close integration with proprietary hardware. The system enforces strict file security restrictions by default (through System Integrity Protection) and prioritizes smooth screen animations that follow the monitor's physical refresh rate. It is heavily optimized for the Apple ecosystem (such as iCloud, AirDrop, and continuity with iPhone).",
    linguagem: "The core uses C and C++. The higher-level interface layers, animations, and the Cocoa framework are written in Objective-C and the modern Swift language.",
    kernel: "Hybrid (XNU - 'X is Not Unix'). It consists of a unified architecture that incorporates the Mach microkernel (responsible for managing processor threads and low-level message passing) together with substantial parts of the open-source FreeBSD operating system (which handles file systems, standard Unix permissions, and network connections).",
    fontes: [
        "Apple Developer - Kernel Programming Guide",
        "Amit Singh - Mac OS X Internals: A Systems Approach",
        "Darwin Open Source Repository (apple.com)"
    ]
};

export const osDetailsMapPortuguese: Record<OSKey, OsDetails> = {
    linux: linuxInfoPortuguese,
    windows: windowsInfoPortuguese,
    mac: macosInfoPortuguese,
};

export const osDetailsMapEnglish: Record<OSKey, OsDetails> = {
    linux: linuxInfoEnglish,
    windows: windowsInfoEnglish,
    mac: macosInfoEnglish,
};