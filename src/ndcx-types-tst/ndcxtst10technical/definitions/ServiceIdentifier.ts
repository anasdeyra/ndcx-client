import { SpecialRequirementsInfo } from "./SpecialRequirementsInfo";
import { SeatDetails2 } from "./SeatDetails2";
import { QuotaInfo } from "./QuotaInfo";

/**
 * serviceIdentifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ServiceIdentifier {
    /** specialRequirementsInfo */
    specialRequirementsInfo?: SpecialRequirementsInfo;
    /** seatDetails */
    seatDetails?: SeatDetails2;
    /** quotaInfo */
    quotaInfo?: QuotaInfo;
}
