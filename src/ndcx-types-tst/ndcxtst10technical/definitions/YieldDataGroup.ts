import { YieldInformations } from "./YieldInformations";
import { ClassCombinaison } from "./ClassCombinaison";
import { Ondyield } from "./Ondyield";
import { PointOfCommencement } from "./PointOfCommencement";

/**
 * yieldDataGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface YieldDataGroup {
    /** yieldInformations */
    yieldInformations?: YieldInformations;
    /** classCombinaison */
    classCombinaison?: ClassCombinaison;
    /** ondyield */
    ondyield?: Ondyield;
    /** tripOnD */
    tripOnD?: Ondyield;
    /** pointOfCommencement */
    pointOfCommencement?: PointOfCommencement;
}
