import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { MainLayout, SearchBar, EVCard, ActionModal } from "../components";
import unlockImage from "../assets/images/unlock.png";
import { useAuth } from "../contexts/AuthContext";
import { getBookingsToUnlock, unlockBooking } from "../api";
import type { Booking } from "../api";

type Station = {
    id: number;
    title: string;
    address: string;
    labels: { text: string; color: string }[];
    actions: ReactNode[];
};

export default function ServiceUnlockChargerPage() {
    const navigate = useNavigate();
    const [stations, setStations] = useState<Station[]>([]);
    const [filteredStations, setFilteredStations] = useState<Station[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const { axiosInstance } = useAuth();
    const [isActionModalOpen, setActionModalOpen] = useState(false);
    const [selectedBookingId, setSelectedBookingId] = useState<number | null>(null);

    const handleCheckDetails = () => () => {
        navigate("/service/session", { state: { bookingId: selectedBookingId } });
    };

    // Simulate API call
    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const bookings = await getBookingsToUnlock(axiosInstance);
                const now = new Date();

                const mappedStations = bookings.map((booking: Booking) => {
                    const startTime = new Date(booking.startTime);
                    const endTime = new Date(startTime.getTime() + 30 * 60000);

                    // Rule 1: startTime is after now
                    if (startTime > now) {
                        return {
                            id: booking.slot.station.stationId,
                            title: booking.slot.station.name,
                            address: booking.slot.station.address,
                            labels: [
                                {
                                    text: startTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                                    color: "bg-red-200 text-red-800",
                                },
                            ],
                            actions: [],
                        };
                    }

                    // Rule 2: startTime is before now, and startTime+30min is after now, and status is "Used"
                    if (startTime <= now && endTime > now && booking.status === "Used") {
                        return {
                            id: booking.slot.station.stationId,
                            title: booking.slot.station.name,
                            address: booking.slot.station.address,
                            labels: [
                                {
                                    text: startTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                                    color: "bg-yellow-200 text-yellow-800",
                                },
                            ],
                            actions: [
                                <button
                                    key="charging"
                                    onClick={() => {
                                        setSelectedBookingId(booking.bookingId);
                                        handleCheckDetails()();
                                    }}
                                    className="bg-gray-300 text-gray-700 px-4 py-1.5 rounded-md text-lg cursor-pointer"
                                >
                                    Charging: Check Details
                                </button>,
                            ],
                        };
                    }

                    // Default: green label, unlock button
                    return {
                        id: booking.slot.station.stationId,
                        title: booking.slot.station.name,
                        address: booking.slot.station.address,
                        labels: [
                            {
                                text: startTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                                color: "bg-green-200 text-green-800",
                            },
                        ],
                        actions: [
                            <button
                                key="unlock"
                                onClick={() => {
                                    setSelectedBookingId(booking.bookingId);
                                    setActionModalOpen(true);
                                }}
                                className="bg-blue-primary hover:bg-blue-primary-hover cursor-pointer text-white px-4 py-1.5 rounded-md text-lg"
                            >
                                Unlock
                            </button>,
                        ],
                    };
                });

                setStations(mappedStations);
                setFilteredStations(mappedStations);
            } catch (err) {
                console.error("Failed to load bookings:", err);
            }
        };

        fetchBookings();
    }, []);

    // Filter when search term changes
    useEffect(() => {
        const results = stations.filter((station) =>
            station.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredStations(results);
    }, [searchTerm, stations]);;

    const handleConfirm = async () => {
        if (selectedBookingId !== null) {
            try {
                await unlockBooking(axiosInstance, selectedBookingId);
                console.log("Charger unlocked");
                setActionModalOpen(false);
                navigate("/service/session", { state: { bookingId: selectedBookingId } });
            } catch (error) {
                console.error("Failed to unlock charger:", error);
            }
        }
    };

    return (
        <MainLayout>
            <div className="flex h-screen">
                <div className="flex-1 p-10 flex flex-col">
                    {/* Left side content */}
                    <h1 className="text-4xl font-bold mb-2">Unlock Chargers</h1>
                    <label className="text-xl mb-10 block">
                        Manage the status of EV charging stations
                    </label>
                    <hr className="border-gray-200 mb-10 border-2" />
                    <SearchBar
                        placeholder="Search for Charging Station"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="mt-5 flex-1 overflow-y-scroll space-y-4 pr-6">
                        {filteredStations.map((station, index) => (
                            <EVCard
                                key={index}
                                title={station.title}
                                address={station.address}
                                labels={station.labels}
                                actions={station.actions}
                            />
                        ))}
                    </div>
                </div>
                <div className="flex-1 flex items-center justify-center">
                    {/* Right side content */}
                    <img
                        src={unlockImage}
                        alt="Placeholder"
                        className="max-w-[75%] max-h-[75%] object-contain"
                    />
                </div>
            </div>
            <ActionModal
                isOpen={isActionModalOpen}
                title="Unlock EV Charging Station Slot"
                message="Are you sure you want to unlock this charging station slot?"
                onCancel={() => setActionModalOpen(false)}
                actions={
                    <>
                        <button
                            onClick={() => setActionModalOpen(false)}
                            className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-800 text-lg rounded-md hover:bg-gray-300"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleConfirm}
                            className="cursor-pointer px-4 py-2 bg-blue-primary text-white text-lg rounded-md hover:bg-blue-primary-hover"
                        >
                            Confirm
                        </button>
                    </>
                }
            />
        </MainLayout>
    );
}
