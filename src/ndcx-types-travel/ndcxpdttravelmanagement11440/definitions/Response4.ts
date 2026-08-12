import { ALaCarteOffer2 } from "./ALaCarteOffer2";
import { DataLists7 } from "./DataLists7";
import { MessageProcessing } from "./MessageProcessing";
import { Metadata7 } from "./Metadata7";
import { Policy2 } from "./Policy2";
import { ResponseParameters4 } from "./ResponseParameters4";
import { SeatMap } from "./SeatMap";
import { ShoppingResponse4 } from "./ShoppingResponse4";
import { Warning4 } from "./Warning4";

/**
 * Response
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Response4 {
    /** ALaCarteOffer */
    ALaCarteOffer?: ALaCarteOffer2;
    /** DataLists */
    DataLists?: DataLists7;
    /** MessageProcessing */
    MessageProcessing?: MessageProcessing;
    /** Metadata */
    Metadata?: Metadata7;
    /** Policy[] */
    Policy?: Array<Policy2>;
    /** ResponseParameters */
    ResponseParameters?: ResponseParameters4;
    /** SeatMap[] */
    SeatMap?: Array<SeatMap>;
    /** ShoppingResponse */
    ShoppingResponse?: ShoppingResponse4;
    /** Warning[] */
    Warning?: Array<Warning4>;
}
