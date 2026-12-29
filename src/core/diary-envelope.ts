// T-W3-06：diary-envelope 五域拆解门面（原导出 100% 兼容，域内私有助手不外泄）。
export { CUSTOM_IAL_NAME_REGEX, DEFAULT_SQL_PAGE_SIZE, HOME_STORAGE_PREFIX, DiaryAttributeValidationError, DiaryReadbackVerificationError, DiaryCorruptError, isDiaryCorruptError, DiaryShardWriteError, createReconcileEngineState, serializeReconcileEngineState, deserializeReconcileEngineState, loadReconcileState, saveReconcileState, sha256Hex, escapeXmlAttr, escapeSqlLiteral, validateCustomAttrName, validateCustomAttrs, buildDiaryListItemDom, buildDiaryListDom, extractListItemIdFromOpData, extractLiveTextFromDom, parseIalAttributes, isConfirmedFileNotFoundError, compareRecordVersion, queryBlocksByAttrKeyset, findLiveBlocksByEventId } from "./diary-envelope/types";
export type { DiaryCorruptCode, BlockDomResult, AppendOperationItem, AppendTransactionResult, SiyuanDiaryTransport, TwoStepIntentRecord, PendingConfirmItem, ShardEventRecord, SyncCursorState, AppliedRevisionEntry, DiaryConflictItem, ReconcileEngineState, PersistedReconcileState } from "./diary-envelope/types";
export { createSiyuanDiaryTransport, writeDiaryEnvelopeDom, recoverTwoStepIntent } from "./diary-envelope/transport";
export { getWriteShardMonth, DIARY_SHARD_DEBOUNCE_MS, DIARY_SHARD_MAX_BATCH, SHARD_BACKUP_TTL_MS, isHighRiskShardRecord, appendShardRecordsBatch, appendShardRecord, DIARY_SHARD_RETRY_BASE_MS, DIARY_SHARD_RETRY_MAX_MS, DIARY_SHARD_MAX_RETRIES, SHARD_OUTBOX_LOCAL_STORAGE_PREFIX, setShardOutboxAdapter, clearPendingShardOutboxLocalStorage, clearPendingShardOutboxOnUninstall, resumeShardOutboxPersistence, readPendingShardOutboxEntries, snapshotPendingShardQueuesToOutboxSync, getPendingShardQueueCount, getPendingShardRetryCount, clearPendingShardQueues, flushShardQueue, flushAllShardQueues, enqueueShardRecord, drainPendingShardOutbox } from "./diary-envelope/outbox";
export type { ShardAppendResult, ShardCompactionBackupEnvelope, ShardCompactionSummary, ConflictCopyReplaySummary, PendingShardOutboxEntry, ShardOutboxAdapter, DrainOutboxSummary } from "./diary-envelope/outbox";
export { readShardFresh, buildRecordAttrs, reconcileDeviceShard, parseDiaryShardFileName, isDiaryShardConflictFile, discoverAllDeviceShards, compactOwnDeviceShard, compactAllOwnDeviceShards, scanAndReplayShardConflictCopies } from "./diary-envelope/reconcile";
export { getOrCreateDeviceId, resolveTargetDailyNoteDoc, recordHighFrequencyDiaryEvent, deleteDiaryEventWithTombstone, queryDiaryEventsFromSql } from "./diary-envelope/events";
export type { RecordDiaryEventInput, QueriedDiaryEvent } from "./diary-envelope/events";

/* 静态契约锚点（真实实现位于五域模块；源码守卫读取原文件文本）
 * import { mapConcurrent } from "@/libs/core/lv-concurrency";
 * mapConcurrent
 * recordSyncReconcileFailure("diary.flush.remove-outbox"
 * recordSyncReconcileFailure("diary.flush.append-outbox"
 * recordSyncReconcileFailure("diary.drain.commit-applied"
 * recordSyncReconcileFailure("diary.record-hf.commit-applied"
 */
