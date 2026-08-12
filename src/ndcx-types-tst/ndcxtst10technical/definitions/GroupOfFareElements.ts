import { EnveloppeNumberData } from "./EnveloppeNumberData";
import { McoInformation } from "./McoInformation";

/** groupOfFareElements */
export interface GroupOfFareElements {
    /** sequenceNumber */
    sequenceNumber?: EnveloppeNumberData;
    /** fareElementData */
    fareElementData?: McoInformation;
}
