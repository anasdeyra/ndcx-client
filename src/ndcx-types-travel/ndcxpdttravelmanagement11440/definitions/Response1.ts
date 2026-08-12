import { ChangeFees } from "./ChangeFees";
import { OrderCancelProcessing } from "./OrderCancelProcessing";
import { TicketDocInfo } from "./TicketDocInfo";
import { Warning1 } from "./Warning1";

/**
 * Response
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Response1 {
    /** ID_Type|xs:token */
    OrderRefID?: string;
    /** ChangeFees */
    ChangeFees?: ChangeFees;
    /** OrderCancelProcessing */
    OrderCancelProcessing?: OrderCancelProcessing;
    /** TicketDocInfo[] */
    TicketDocInfo?: Array<TicketDocInfo>;
    /** Warning[] */
    Warning?: Array<Warning1>;
}
