import { FopPnrDetails } from "./FopPnrDetails";
import { FopSequenceNumber } from "./FopSequenceNumber";
import { FopFreeflow } from "./FopFreeflow";
import { PnrSupplementaryData } from "./PnrSupplementaryData";
import { PaymentModule } from "./PaymentModule";

/**
 * structuredFop
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface StructuredFop {
    /** fopPNRDetails */
    fopPNRDetails?: FopPnrDetails;
    /** fopSequenceNumber */
    fopSequenceNumber?: FopSequenceNumber;
    /** fopFreeflow */
    fopFreeflow?: FopFreeflow;
    /** pnrSupplementaryData[] */
    pnrSupplementaryData?: Array<PnrSupplementaryData>;
    /** paymentModule */
    paymentModule?: PaymentModule;
}
