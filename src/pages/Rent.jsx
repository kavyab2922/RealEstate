import { rentData } from "../data/rentData";
import PropertyCard from "../components/property/PropertyCard";

export default function Rent() {
  return <div className="grid">{rentData.map(p=><PropertyCard key={p.id} property={p} />)}</div>;
}