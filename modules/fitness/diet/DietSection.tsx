interface Props {
    title: string;
    items: {
        label: string;
        checked: boolean;
        onToggle: () => void;
    }[];
}

export default function DietSection({
                                        title,
                                        items
                                    }: Props) {

    return (

        <div className="border border-zinc-800 rounded-xl p-6">

            <h2 className="text-xl font-bold mb-4">
                {title}
            </h2>

            <div className="space-y-3">

                {items.map((item) => (

                    <label
                        key={item.label}
                        className="flex items-center gap-3"
                    >

                        <input
                            type="checkbox"
                            checked={item.checked}
                            onChange={item.onToggle}
                        />

                        <span>
                            {item.label}
                        </span>

                    </label>

                ))}

            </div>

        </div>
    );
}