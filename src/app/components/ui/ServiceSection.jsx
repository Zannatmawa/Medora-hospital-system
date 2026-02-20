export default function ServicesSection() {
    return (
        <section className="py-16 px-6 bg-base-100">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">Our Services</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="card bg-base-200 shadow-xl">
                    <div className="card-body">
                        <h3 className="card-title">Cardiology</h3>
                        <p>Advanced heart care with expert cardiologists.</p>
                    </div>
                </div>
                <div className="card bg-base-200 shadow-xl">
                    <div className="card-body">
                        <h3 className="card-title">Neurology</h3>
                        <p>Specialized treatment for neurological disorders.</p>
                    </div>
                </div>
                <div className="card bg-base-200 shadow-xl">
                    <div className="card-body">
                        <h3 className="card-title">Pediatrics</h3>
                        <p>Comprehensive care for infants and children.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
