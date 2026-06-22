interface Props {
    litres: number;
    onChange: (value: number) => void;
}

export default function WaterTracker({
                                         litres,
                                         onChange
                                     }: Props) {

    return (

        <div className="border border-zinc-800 rounded-xl p-6">

            <h2 className="text-xl font-bold mb-4">
                Water Intake
            </h2>

            <div className="flex gap-2">

                {[0,1,2,3,4].map((value) => (

                    <button
                        key={value}
                        onClick={() => onChange(value)}
                        className={`
                            px-4 py-2 rounded-lg
                            ${
                            litres >= value
                                ? "bg-white text-black"
                                : "bg-zinc-900"
                        }
                        `}
                    >
                        {value}L
                    </button>

                ))}

            </div>

        </div>
    );
}