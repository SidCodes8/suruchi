export default function TestimonialsPage() {
    const testimonials = [
        {
            name: "Priya Sharma",
            role: "Customer",
            content: "The beanie I ordered is absolutely beautiful! The yarn is so soft and the craftsmanship is perfect. Highly recommend!",
            image: "https://randomuser.me/api/portraits/women/1.jpg"
        },
        {
            name: "Anjali Gupta",
            role: "Customer",
            content: "Suruchi made a custom shawl for my mother and she loved it. The attention to detail is amazing. Will order again.",
            image: "https://randomuser.me/api/portraits/women/2.jpg"
        },
        {
            name: "Rohan Mehta",
            role: "Customer",
            content: "Ordered an Amigurumi doll for my niece. It's adorable and very safe for kids. Delivery was also on time.",
            image: "https://randomuser.me/api/portraits/men/1.jpg"
        },
        {
            name: "Sneha Reddy",
            role: "Customer",
            content: "I love the sustainable packaging and the personal note. It feels truly special to receive a package from Suruchi_Blossoms.",
            image: "https://randomuser.me/api/portraits/women/3.jpg"
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
             <div className="text-center mb-16">
                <h1 className="text-4xl font-serif font-bold text-floral-dark mb-4">Customer Love</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Nothing makes us happier than seeing our creations bring joy to you. Here's what our lovely customers have to say.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map((t, i) => (
                    <div key={i} className="bg-white p-8 rounded-lg shadow-md border-t-4 border-floral-sage">
                        <div className="flex items-center mb-4">
                            <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full mr-4" />
                            <div>
                                <h4 className="font-bold text-gray-800">{t.name}</h4>
                                <span className="text-xs text-gray-500">{t.role}</span>
                            </div>
                        </div>
                        <p className="text-gray-600 italic">"{t.content}"</p>
                    </div>
                ))}
            </div>

            {/* Screenshot Grid Placeholder */}
             <div className="mt-20">
                <h2 className="text-2xl font-serif font-bold text-center text-floral-dark mb-8">From Our WhatsApp Chats</h2>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-[9/16] bg-gray-200 rounded-lg flex items-center justify-center">
                            <span className="text-gray-500 text-sm">Review Screenshot {i}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
