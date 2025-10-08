import { SimulatedWalletService, WalletId } from './wallet.service';

export interface SweepingService {
  /**
   * Sweep all funds from the user wallet to a specified address.
   * @param fromWalletId - Wallet to sweep from
   * @param toAddress - Target address for sweeping funds
   * @returns {Promise<SweepResult>}
   */
  sweepAll(walletIds: WalletId[], toAddress: WalletId): Promise<void>;
}

export class TaskSweepingService implements SweepingService {
  constructor(
    private walletService: SimulatedWalletService,
    private mainWalletId: string,
  ) {}

  async sweepAll(walletIds: WalletId[], toWalletId: WalletId): Promise<void> {
    for (const walletId of walletIds) {
      const ethBalance = this.walletService.getBalance(walletId, 'ETH');
      const usdtBalance = this.walletService.getBalance(walletId, 'USDT');

      if (ethBalance >= this.walletService.gasFeeAmount && usdtBalance > 0) {
        this.walletService.send(walletId, toWalletId, 'USDT', usdtBalance);
      }
    }
  }
}
