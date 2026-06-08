import Image from "next/image";

export default function Home() {
    const galleryImages = [
        "/gallery/bird-care.jpeg",
        "/gallery/bird-care-1.png",
        "/gallery/bird-care-2.png",
        "/gallery/Animal.jpeg",
        "/gallery/Animal-2.jpeg",
        "/gallery/Animal-and-bird-care-1.jpeg",
        "/gallery/Education-and-student-support.jpeg",
        "/gallery/Education-and-student-support-1.jpeg",
        "/gallery/Education-and-student-support-2.jpeg",
        "/gallery/Helping families-in-need.jpeg",
    ];

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-green-700 text-white">
                <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                    <div className="flex justify-center mb-6">
                        <Image
                            src="/logo.png"
                            alt="SKSS Logo"
                            width={120}
                            height={120}
                            className="rounded-full bg-white p-2"
                        />
                    </div>

                    <h1 className="text-5xl font-bold mb-4">
                        सत्य करूणा सेवा समिति
                    </h1>

                    <p className="text-2xl mb-4">
                        सेवा • करुणा • मानवता
                    </p>

                    <p className="max-w-3xl mx-auto text-lg">
                        जरूरतमंदों की सेवा, मानवता का सम्मान
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <a
                            href="https://chat.whatsapp.com/BC5WRUwmrQhIweXaU6YaT6"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold"
                        >
                            Join WhatsApp
                        </a>

                        <a
                            href="#gallery"
                            className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold"
                        >
                            View Activities
                        </a>
                    </div>
                </div>
            </section>

            {/* About */}
            <section className="py-16">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-8">हमारा परिचय</h2>

                    <p className="text-lg leading-8 text-gray-700">
                        सत्य करूणा सेवा समिति समाज के युवाओं द्वारा संचालित एक सेवा संगठन है,
                        जिसका उद्देश्य जरूरतमंद लोगों की सहायता करना, शिक्षा को बढ़ावा देना,
                        पर्यावरण संरक्षण, पशु-पक्षी सेवा एवं मानवता के कार्यों को आगे बढ़ाना है।
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="bg-green-50 py-16">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-10">
                        Our Mission
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            "जरूरतमंद परिवारों की सहायता",
                            "शिक्षा एवं छात्र सहायता",
                            "पशु एवं पक्षी सेवा",
                            "पर्यावरण संरक्षण",
                            "सामाजिक जागरूकता",
                            "आपदा राहत कार्य",
                        ].map((item) => (
                            <div
                                key={item}
                                className="bg-white p-6 rounded-xl shadow text-center"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Activities */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-10">
                        Our Activities
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-white shadow rounded-xl p-6">
                            🧥 Sweater Distribution
                        </div>

                        <div className="bg-white shadow rounded-xl p-6">
                            🐦 Bird Water Pot Campaign
                        </div>

                        <div className="bg-white shadow rounded-xl p-6">
                            🐄 Cow Safety Campaign
                        </div>

                        <div className="bg-white shadow rounded-xl p-6">
                            👰 Marriage Assistance
                        </div>

                        <div className="bg-white shadow rounded-xl p-6">
                            ❤️ Community Service
                        </div>

                        <div className="bg-white shadow rounded-xl p-6">
                            🌱 Environment Protection
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="bg-green-700 text-white py-16">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-center">
                    <div>
                        <h3 className="text-4xl font-bold">100+</h3>
                        <p>Members</p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold">10+</h3>
                        <p>Projects</p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold">50+</h3>
                        <p>Villages</p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold">500+</h3>
                        <p>Beneficiaries</p>
                    </div>
                </div>
            </section>

            {/* Gallery */}
            <section id="gallery" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-4">
                        Photo Gallery
                    </h2>

                    <p className="text-center text-gray-600 mb-12">
                        समिति द्वारा किए गए सेवा कार्यों की झलकियां
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {galleryImages.map((img, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-xl shadow-lg bg-white"
                            >
                                <img
                                    src={img}
                                    alt={`Gallery ${index}`}
                                    className="w-full h-64 object-cover hover:scale-105 transition duration-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Donation */}
            <section className="py-20 text-center" id="donate">
                <h2 className="text-4xl font-bold mb-8">
                    Donate For A Good Cause
                </h2>

                <div className="flex justify-center">
                    <Image
                        src="/qr.jpg"
                        alt="Donation QR"
                        width={300}
                        height={300}
                    />
                </div>

                <p className="mt-6 text-lg">
                    आपका छोटा सा सहयोग किसी के जीवन में बड़ा बदलाव ला सकता है।
                </p>
            </section>

            {/* Contact */}
            <section className="bg-gray-100 py-16">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-8">Contact Us</h2>

                    <p className="mb-3">📞 7414836516</p>

                    <p className="mb-3">
                        📧 satyakarunasevatrust@gmail.com
                    </p>

                    <p className="mb-3">
                        Instagram: @satya_karuna_seva
                    </p>

                    <p>
                        Facebook: Satya Karuna Seva Samiti
                    </p>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-green-800 text-white py-8 text-center">
                <h3 className="text-2xl font-bold">
                    सत्य करूणा सेवा समिति
                </h3>

                <p className="mt-2">
                    एक छोटा प्रयास, बड़ा बदलाव
                </p>

                <p className="mt-4">
                    © 2026 Satya Karuna Seva Samiti. All Rights Reserved.
                </p>
            </footer>
        </main>
    );
}