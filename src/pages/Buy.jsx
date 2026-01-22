import { buyData } from "../data/buyData";
import PropertyCard from "../components/property/PropertyCard";

export default function Buy() {
  return <div className="grid">{buyData.map(p=><PropertyCard key={p.id} property={p} />)}</div>;
}