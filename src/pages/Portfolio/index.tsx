import { Header } from "../../components/Header"
import { Footer } from "../../components/Footer"
import { CardOs } from "../../components/CardOs"
import { useNavigate, useParams } from "react-router-dom"
import { osDetailsMapPortuguese, osDetailsMapEnglish } from "../../data/dataOS/dataOsDetails"
import { type OSKey } from "../../data/dataOS/dataOS"
import { useLanguage } from "../../context/languageContext"

const OS_LIST: { key: OSKey; label: string }[] = [
    { key: "linux", label: "Linux" },
    { key: "windows", label: "Windows" },
    { key: "mac", label: "macOS" },
];

const isOsKey = (value: string | undefined): value is OSKey => {
    return value === "linux" || value === "windows" || value === "mac";
};

export const Portifolio = () => {
    const navigate = useNavigate();
    const { os } = useParams<{ os: string }>();
    const { language } = useLanguage();

    const osSelected: OSKey = isOsKey(os) ? os : "linux";

    return (
        <>
            <Header />
            <main className="max-w-4xl mx-auto px-6 py-16 flex flex-col gap-10">
                <div>
                    {language === "portuguese" ? <CardOs os={osDetailsMapPortuguese[osSelected]} /> : <CardOs os={osDetailsMapEnglish[osSelected]} />}
                </div>

                <div className="flex justify-center gap-4">
                    {OS_LIST.map((item) => {
                        const isActive = item.key === osSelected;
                        return (
                            <button
                                key={item.key}
                                onClick={() => navigate(`/portifolio/${item.key}`)}
                                className={`px-5 py-2 rounded-full font-mono text-sm border transition-colors ${isActive
                                    ? "border-black dark:border-zinc-100 bg-zinc-200 dark:bg-zinc-900"
                                    : "border-zinc-300 dark:border-zinc-800 opacity-60 hover:opacity-100 hover:bg-zinc-200 dark:hover:bg-zinc-900"
                                    }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>
            </main>
            <Footer />
        </>
    )
}