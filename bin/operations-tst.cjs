/**
 * Operations for the NDCX_TST_1.0_Technical.wsdl (10 ops).
 * Each entry: [wrapperMethodName, inputTypeName, replyTypeName]
 * Type names must match the exports from the generated index.ts
 * (i.e. wsdl-tsclient's normalized camelCase class names).
 */
module.exports = [
  ["masterPricerSearch", "FareMasterPricerTravelBoardSearch", "FareMasterPricerTravelBoardSearchReply"],
  ["pnrAddMultiElements", "PnrAddMultiElements", "PnrReply"],
  ["pnrCancel", "PnrCancel", "PnrReply1"],
  ["pnrRetrieve", "PnrRetrieve", "PnrReply2"],
  ["pnrList", "PnrRetrieve1", "PnrList"],
  ["queueList", "QueueList", "QueueListReply"],
  ["queuePlacePnr", "QueuePlacePnr", "QueuePlacePnrReply"],
  ["signOut", "SecuritySignOut", "SecuritySignOutReply"],
  ["ticketDisplayTsmp", "TicketDisplayTsmp", "TicketDisplayTsmpReply"],
  ["ticketDisplayTst", "TicketDisplayTst", "TicketDisplayTstReply"],
];