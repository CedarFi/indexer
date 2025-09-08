import {
    DefaultUnstakedFeeChanged as DefaultUnstakedFeeChangedEvent,
    OwnerChanged as OwnerChangedEvent,
    PoolCreated as PoolCreatedEvent,
    SwapFeeManagerChanged as SwapFeeManagerChangedEvent,
    SwapFeeModuleChanged as SwapFeeModuleChangedEvent,
    TickSpacingEnabled as TickSpacingEnabledEvent,
    UnstakedFeeManagerChanged as UnstakedFeeManagerChangedEvent,
    UnstakedFeeModuleChanged as UnstakedFeeModuleChangedEvent,
} from '../generated/CLFactory/CLFactory';
import {
    DefaultUnstakedFeeChanged,
    OwnerChanged,
    PoolCreated,
    SwapFeeManagerChanged,
    SwapFeeModuleChanged,
    TickSpacingEnabled,
    UnstakedFeeManagerChanged,
    UnstakedFeeModuleChanged,
} from '../generated/schema';

export function handleDefaultUnstakedFeeChanged(event: DefaultUnstakedFeeChangedEvent): void {
    let entity = new DefaultUnstakedFeeChanged(event.transaction.hash.concatI32(event.logIndex.toI32()));
    entity.oldUnstakedFee = event.params.oldUnstakedFee;
    entity.newUnstakedFee = event.params.newUnstakedFee;

    entity.blockNumber = event.block.number;
    entity.blockTimestamp = event.block.timestamp;
    entity.transactionHash = event.transaction.hash;

    entity.save();
}

export function handleOwnerChanged(event: OwnerChangedEvent): void {
    let entity = new OwnerChanged(event.transaction.hash.concatI32(event.logIndex.toI32()));
    entity.oldOwner = event.params.oldOwner;
    entity.newOwner = event.params.newOwner;

    entity.blockNumber = event.block.number;
    entity.blockTimestamp = event.block.timestamp;
    entity.transactionHash = event.transaction.hash;

    entity.save();
}

export function handlePoolCreated(event: PoolCreatedEvent): void {
    let entity = new PoolCreated(event.transaction.hash.concatI32(event.logIndex.toI32()));
    entity.token0 = event.params.token0;
    entity.token1 = event.params.token1;
    entity.tickSpacing = event.params.tickSpacing;
    entity.pool = event.params.pool;

    entity.blockNumber = event.block.number;
    entity.blockTimestamp = event.block.timestamp;
    entity.transactionHash = event.transaction.hash;

    entity.save();
}

export function handleSwapFeeManagerChanged(event: SwapFeeManagerChangedEvent): void {
    let entity = new SwapFeeManagerChanged(event.transaction.hash.concatI32(event.logIndex.toI32()));
    entity.oldFeeManager = event.params.oldFeeManager;
    entity.newFeeManager = event.params.newFeeManager;

    entity.blockNumber = event.block.number;
    entity.blockTimestamp = event.block.timestamp;
    entity.transactionHash = event.transaction.hash;

    entity.save();
}

export function handleSwapFeeModuleChanged(event: SwapFeeModuleChangedEvent): void {
    let entity = new SwapFeeModuleChanged(event.transaction.hash.concatI32(event.logIndex.toI32()));
    entity.oldFeeModule = event.params.oldFeeModule;
    entity.newFeeModule = event.params.newFeeModule;

    entity.blockNumber = event.block.number;
    entity.blockTimestamp = event.block.timestamp;
    entity.transactionHash = event.transaction.hash;

    entity.save();
}

export function handleTickSpacingEnabled(event: TickSpacingEnabledEvent): void {
    let entity = new TickSpacingEnabled(event.transaction.hash.concatI32(event.logIndex.toI32()));
    entity.tickSpacing = event.params.tickSpacing;
    entity.fee = event.params.fee;

    entity.blockNumber = event.block.number;
    entity.blockTimestamp = event.block.timestamp;
    entity.transactionHash = event.transaction.hash;

    entity.save();
}

export function handleUnstakedFeeManagerChanged(event: UnstakedFeeManagerChangedEvent): void {
    let entity = new UnstakedFeeManagerChanged(event.transaction.hash.concatI32(event.logIndex.toI32()));
    entity.oldFeeManager = event.params.oldFeeManager;
    entity.newFeeManager = event.params.newFeeManager;

    entity.blockNumber = event.block.number;
    entity.blockTimestamp = event.block.timestamp;
    entity.transactionHash = event.transaction.hash;

    entity.save();
}

export function handleUnstakedFeeModuleChanged(event: UnstakedFeeModuleChangedEvent): void {
    let entity = new UnstakedFeeModuleChanged(event.transaction.hash.concatI32(event.logIndex.toI32()));
    entity.oldFeeModule = event.params.oldFeeModule;
    entity.newFeeModule = event.params.newFeeModule;

    entity.blockNumber = event.block.number;
    entity.blockTimestamp = event.block.timestamp;
    entity.transactionHash = event.transaction.hash;

    entity.save();
}
