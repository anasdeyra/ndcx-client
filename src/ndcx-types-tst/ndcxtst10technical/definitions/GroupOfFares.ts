import { ProductInformation } from "./ProductInformation";
import { FareCalculationCodeDetails } from "./FareCalculationCodeDetails";
import { TicketInfos } from "./TicketInfos";
import { FareFamiliesRef } from "./FareFamiliesRef";

/** groupOfFares */
export interface GroupOfFares {
    /** productInformation */
    productInformation?: ProductInformation;
    /** fareCalculationCodeDetails[] */
    fareCalculationCodeDetails?: Array<FareCalculationCodeDetails>;
    /** ticketInfos */
    ticketInfos?: TicketInfos;
    /** fareFamiliesRef */
    fareFamiliesRef?: FareFamiliesRef;
}
