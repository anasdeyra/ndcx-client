import { Marker1 } from "./Marker1";
import { DataElementsIndiv } from "./DataElementsIndiv";

/** dataElementsMaster */
export interface DataElementsMaster {
    /** marker1 */
    marker1?: Marker1;
    /** dataElementsIndiv[] */
    dataElementsIndiv?: Array<DataElementsIndiv>;
}
