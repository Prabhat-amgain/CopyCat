import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Heart,
  Mail,
  QrCode,
  Wallet,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackGoogleFormRedirect, trackSupportCta } from '../lib/analytics';
import {
  buildPayPalDonateUrl,
  detectDefaultSupportRegion,
  formatSupportAmount,
  isSafeAssetUrl,
  resolveSupportCheckoutUrl,
  type SupportRegion,
} from '../lib/support';
import type { NepalWalletConfig } from '../types/site';
import { Modal } from './ui/Modal';

type NepalProvider = 'esewa' | 'khalti';

export interface SupportSectionProps {
  /** When rendered inside dedicated SupportPage, omits duplicate section header. */
  standalone?: boolean;
}

export function SupportSection({ standalone = false }: SupportSectionProps) {
  const [region, setRegion] = useState<SupportRegion>(() =>
    detectDefaultSupportRegion()
  );

  const globalPresets = siteConfig.support.presets;
  const nepalPresets = siteConfig.support.nepal.presets;

  const [selectedGlobalAmount, setSelectedGlobalAmount] = useState<number>(
    globalPresets[1]?.amount ?? globalPresets[0]?.amount ?? 5
  );
  const [selectedNepalAmount, setSelectedNepalAmount] = useState<number>(
    nepalPresets.find((p) => p.amount === 100)?.amount ??
      nepalPresets[0]?.amount ??
      100
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [activeNepalProvider, setActiveNepalProvider] =
    useState<NepalProvider | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const isNepal = region === 'nepal';
  const activePresets = isNepal ? nepalPresets : globalPresets;
  const selectedAmount = isNepal ? selectedNepalAmount : selectedGlobalAmount;

  const selectedPreset =
    activePresets.find((p) => p.amount === selectedAmount) ?? activePresets[0];

  const currency = isNepal ? 'NPR' : 'USD';
  const formattedAmount = formatSupportAmount(selectedPreset.amount, currency);

  const kofiCheckoutUrl = resolveSupportCheckoutUrl(
    selectedPreset,
    siteConfig.support.defaultPaymentUrl
  );
  const paypalCheckoutUrl = buildPayPalDonateUrl({
    merchantId: siteConfig.support.paypalMerchantId,
    amount: selectedPreset.amount,
    itemName: `Support CopyCat (${formatSupportAmount(selectedPreset.amount, 'USD')})`,
    currencyCode: 'USD',
  });

  const contactEmail = siteConfig.brand.contactEmail;
  const kofiLogoUrl = isSafeAssetUrl(siteConfig.support.kofiLogoUrl);
  const paypalLogoUrl = isSafeAssetUrl(siteConfig.support.paypalLogoUrl);
  const esewaWallet = siteConfig.support.nepal.esewa;
  const khaltiWallet = siteConfig.support.nepal.khalti;

  const handleCopyValue = async (key: string, value: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      }
    } catch {
      // Clipboard fallback
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  };

  const openNepalModal = (provider: NepalProvider) => {
    setActiveNepalProvider(provider);
    trackSupportCta({
      amount: selectedPreset.amount,
      source: 'support_section',
      hasLiveCheckout: isWalletConfigured(
        provider === 'esewa' ? esewaWallet : khaltiWallet
      ),
      currency: 'NPR',
      provider,
    });
    setModalOpen(true);
  };

  const openDirectModal = () => {
    setActiveNepalProvider(null);
    trackSupportCta({
      amount: selectedPreset.amount,
      source: 'support_section',
      hasLiveCheckout: false,
      currency,
      provider: 'direct',
    });
    setModalOpen(true);
  };

  const modalProviderLabel =
    activeNepalProvider === 'esewa'
      ? 'eSewa'
      : activeNepalProvider === 'khalti'
        ? 'Khalti / Fonepay'
        : 'Direct Contribution';

  const activeNepalWallet =
    activeNepalProvider === 'esewa'
      ? esewaWallet
      : activeNepalProvider === 'khalti'
        ? khaltiWallet
        : null;
  const activeNepalQrUrl = isSafeAssetUrl(activeNepalWallet?.qrUrl);

  return (
    <section
      id="support"
      className={
        standalone
          ? 'border-b border-[#EAEAEA] bg-[#F7F7F8] py-10 sm:py-14 dark:border-[#262626] dark:bg-[#111111]'
          : 'scroll-mt-16 border-b border-[#EAEAEA] bg-[#FFFFFF] py-14 sm:py-20 dark:border-[#262626] dark:bg-[#0A0A0A]'
      }
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
              style={{ textWrap: 'balance' }}
            >
              {siteConfig.support.heading}
            </h2>
            <p className="mt-3 text-base text-[#52525B] dark:text-[#A1A1AA]">
              {siteConfig.support.subheading}
            </p>
          </div>
        )}

        <div
          className={`${standalone ? '' : 'mt-10 '}grid overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] lg:grid-cols-12 dark:border-[#262626] dark:bg-[#141414]`}
        >
          {/* Left Panel: Region Toggle, Amount Selector & Payment Methods */}
          <div className="flex min-w-0 flex-col justify-between border-b border-[#EAEAEA] p-5 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-[#262626]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold tracking-wide text-[#52525B] dark:text-[#A1A1AA]">
                  Choose a contribution
                </p>

                {/* Payment Region Toggle: Default Global (USD) vs Nepal (NPR) */}
                <div
                  role="group"
                  aria-label="Payment region"
                  className="inline-flex rounded-md border border-[#EAEAEA] bg-[#F7F7F8] p-1 dark:border-[#262626] dark:bg-[#0A0A0A]"
                >
                  <button
                    type="button"
                    aria-pressed={region === 'global'}
                    onClick={() => setRegion('global')}
                    className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] ${
                      region === 'global'
                        ? 'bg-[#111111] text-[#FFFFFF] dark:bg-[#FAFAFA] dark:text-[#111111]'
                        : 'text-[#52525B] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Global (USD)</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={region === 'nepal'}
                    onClick={() => setRegion('nepal')}
                    className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] ${
                      region === 'nepal'
                        ? 'bg-[#111111] text-[#FFFFFF] dark:bg-[#FAFAFA] dark:text-[#111111]'
                        : 'text-[#52525B] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Nepal (NPR)</span>
                  </button>
                </div>
              </div>

              <div
                role="group"
                aria-label="Contribution amount"
                className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {activePresets.map((preset) => {
                  const isSelected = preset.amount === selectedPreset.amount;
                  return (
                    <button
                      key={`${region}-${preset.amount}`}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        isNepal
                          ? setSelectedNepalAmount(preset.amount)
                          : setSelectedGlobalAmount(preset.amount)
                      }
                      className={`flex flex-col items-start rounded-md border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer ${
                        isSelected
                          ? 'border-[#E83330] bg-[#FEF2F2]/70 text-[#111111] dark:bg-[#E83330]/10 dark:text-[#FAFAFA]'
                          : 'border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]'
                      }`}
                    >
                      <span
                        className={`font-display font-bold tabular-nums whitespace-nowrap ${
                          isNepal ? 'text-base sm:text-[17px]' : 'text-xl'
                        }`}
                      >
                        {formatSupportAmount(preset.amount, currency)}
                      </span>
                      <span className="mt-0.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {region === 'global' ? (
              <div className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  {kofiCheckoutUrl ? (
                    <a
                      href={kofiCheckoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackSupportCta({
                          amount: selectedPreset.amount,
                          source: 'support_section',
                          hasLiveCheckout: true,
                          currency: 'USD',
                          provider: 'kofi',
                        })
                      }
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#E83330] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#C82320] active:bg-[#B01D1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-offset-[#141414]"
                    >
                      <Heart className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {siteConfig.support.ctaLabel} {formattedAmount} on
                      </span>
                      {kofiLogoUrl ? (
                        <span className="inline-flex h-6 w-[66px] items-center justify-center overflow-hidden rounded bg-[#F4F1EC] px-1">
                          <img
                            src={kofiLogoUrl}
                            alt="Ko-fi"
                            className="h-20 w-16 max-w-none object-contain"
                          />
                        </span>
                      ) : (
                        <span>Ko-fi</span>
                      )}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}

                  {paypalCheckoutUrl ? (
                    <a
                      href={paypalCheckoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackSupportCta({
                          amount: selectedPreset.amount,
                          source: 'support_section',
                          hasLiveCheckout: true,
                          currency: 'USD',
                          provider: 'paypal',
                        })
                      }
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#111111] bg-[#FFFFFF] px-4 text-sm font-semibold text-[#111111] whitespace-nowrap transition-colors duration-150 hover:bg-[#111111] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#FAFAFA] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#111111]"
                    >
                      <span>Pay with</span>
                      {paypalLogoUrl ? (
                        <span className="inline-flex h-6 w-[70px] items-center justify-center overflow-hidden rounded bg-[#FFFFFF] px-1">
                          <img
                            src={paypalLogoUrl}
                            alt="PayPal"
                            className="h-14 w-14 max-w-none object-contain"
                          />
                        </span>
                      ) : (
                        <span>PayPal</span>
                      )}
                      <span>({formattedAmount})</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}

                  {!kofiCheckoutUrl && !paypalCheckoutUrl ? (
                    <button
                      type="button"
                      onClick={openDirectModal}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#E83330] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#C82320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer"
                    >
                      <Heart className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {siteConfig.support.ctaLabel} {formattedAmount}
                      </span>
                    </button>
                  ) : null}
                </div>

                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  One-time global contribution · Cards &amp; PayPal supported · Zero subscription
                </p>
              </div>
            ) : (
              <div className="mt-7 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <NepalWalletCard
                    name="eSewa"
                    ctaName="eSewa"
                    subtitle="Nepal digital wallet"
                    amountLabel={formattedAmount}
                    wallet={esewaWallet}
                    copied={copiedKey === 'esewa-id'}
                    onCopyId={(id) => handleCopyValue('esewa-id', id)}
                    onOpenDetails={() => openNepalModal('esewa')}
                    accentClass="border-[#60BB46]/40 bg-[#60BB46]/10 text-[#2E7D1B] dark:border-[#60BB46]/40 dark:bg-[#60BB46]/15 dark:text-[#8CE073]"
                  />

                  <NepalWalletCard
                    name="Khalti / Fonepay"
                    ctaName="Khalti"
                    subtitle="Wallet & Nepal bank QR"
                    amountLabel={formattedAmount}
                    wallet={khaltiWallet}
                    copied={copiedKey === 'khalti-id'}
                    onCopyId={(id) => handleCopyValue('khalti-id', id)}
                    onOpenDetails={() => openNepalModal('khalti')}
                    accentClass="border-[#5C2D91]/35 bg-[#5C2D91]/10 text-[#5C2D91] dark:border-[#A78BFA]/35 dark:bg-[#5C2D91]/20 dark:text-[#C4B5FD]"
                  />
                </div>

                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  Local NPR contribution · Zero international card fees · Prefer USD? Switch to Global above
                </p>
              </div>
            )}
          </div>

          {/* Right Panel: What Support Funds */}
          <div className="flex min-w-0 flex-col justify-between bg-[#F7F7F8] p-5 sm:p-8 lg:col-span-5 dark:bg-[#111111]">
            <div>
              <h3 className="text-sm font-bold text-[#111111] dark:text-[#FAFAFA]">
                {siteConfig.support.fundingTitle}
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                {siteConfig.support.fundingPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E83330]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#EAEAEA] pt-5 text-xs text-[#52525B] dark:border-[#262626] dark:text-[#A1A1AA]">
              Sponsoring a release? Email{' '}
              <a
                href={`mailto:${contactEmail}`}
                className="font-semibold text-[#111111] underline underline-offset-2 hover:text-[#E83330] dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
              >
                {contactEmail}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Nepal Wallet / Direct Handoff Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`Support CopyCat (${formattedAmount})`}
        subtitle={modalProviderLabel}
      >
        <div className="space-y-5">
          {activeNepalWallet && isWalletConfigured(activeNepalWallet) ? (
            <div className="space-y-4">
              {activeNepalQrUrl ? (
                <div className="flex flex-col items-center rounded-md border border-[#EAEAEA] bg-[#F7F7F8] p-4 dark:border-[#262626] dark:bg-[#0A0A0A]">
                  <img
                    src={activeNepalQrUrl}
                    alt={`${modalProviderLabel} payment QR code`}
                    className="max-h-72 w-auto rounded-md object-contain shadow-sm"
                  />
                  <p className="mt-2.5 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                    Scan with {modalProviderLabel} to send {formattedAmount}
                  </p>
                </div>
              ) : null}

              {activeNepalWallet.id ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#EAEAEA] bg-[#F7F7F8] p-4 dark:border-[#262626] dark:bg-[#111111]">
                  <div>
                    <p className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                      {modalProviderLabel} ID
                      {activeNepalWallet.accountName
                        ? ` · ${activeNepalWallet.accountName}`
                        : ''}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-[#111111] dark:text-[#FAFAFA]">
                      {activeNepalWallet.id}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyValue('modal-wallet-id', activeNepalWallet.id)
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#111111] hover:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#141414] dark:text-[#FAFAFA] cursor-pointer"
                  >
                    {copiedKey === 'modal-wallet-id' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E83330]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy ID</span>
                      </>
                    )}
                  </button>
                </div>
              ) : null}

              <p className="text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Include <strong className="text-[#111111] dark:text-[#FAFAFA]">CopyCat Support</strong> in remarks so we can thank you if you include your email.
              </p>
            </div>
          ) : (
            <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {activeNepalProvider
                ? `${modalProviderLabel} direct ID / QR details are being finalized for ${formattedAmount}. Request our active ${modalProviderLabel} QR or wallet number via email or the form below, and we will reply right away.`
                : `Direct card checkout is being finalized. You can request our current payment link, bank transfer, or QR details for your ${formattedAmount} contribution via our team form or email below.`}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {activeNepalWallet && isWalletConfigured(activeNepalWallet) ? (
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#E83330] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#C82320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Done</span>
              </button>
            ) : (
              <a
                href={siteConfig.contact.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackGoogleFormRedirect({
                    formType: 'contact',
                    source: 'support_modal',
                    url: siteConfig.contact.googleFormUrl,
                  })
                }
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#E83330] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#C82320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330]"
              >
                <span>
                  {activeNepalProvider
                    ? `Request ${modalProviderLabel} QR`
                    : 'Request Payment Details'}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                `Support CopyCat (${formattedAmount}${
                  activeNepalProvider ? ` via ${modalProviderLabel}` : ''
                })`
              )}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#111111] bg-[#FFFFFF] px-4 text-sm font-semibold text-[#111111] whitespace-nowrap transition-colors hover:bg-[#111111] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#FAFAFA] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#111111]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>
                {activeNepalWallet && isWalletConfigured(activeNepalWallet)
                  ? 'Email Receipt (Optional)'
                  : `Email ${contactEmail}`}
              </span>
            </a>

            <button
              type="button"
              onClick={() => handleCopyValue('modal-email', contactEmail)}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#111111] hover:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA] cursor-pointer"
            >
              {copiedKey === 'modal-email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#E83330]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}

function isWalletConfigured(wallet: NepalWalletConfig): boolean {
  return Boolean(wallet.id.trim() || isSafeAssetUrl(wallet.qrUrl));
}

interface NepalWalletCardProps {
  name: string;
  ctaName: string;
  subtitle: string;
  amountLabel: string;
  wallet: NepalWalletConfig;
  copied: boolean;
  accentClass: string;
  onCopyId: (id: string) => void;
  onOpenDetails: () => void;
}

function NepalWalletCard({
  name,
  ctaName,
  subtitle,
  amountLabel,
  wallet,
  copied,
  accentClass,
  onCopyId,
  onOpenDetails,
}: NepalWalletCardProps) {
  const configured = isWalletConfigured(wallet);
  const safeQr = isSafeAssetUrl(wallet.qrUrl);
  const safeLogo = isSafeAssetUrl(wallet.logoUrl);

  return (
    <div className="flex flex-col justify-between rounded-md border border-[#EAEAEA] bg-[#F7F7F8] p-4 dark:border-[#262626] dark:bg-[#0A0A0A]">
      <div>
        <div className="flex items-center justify-between gap-2">
          {safeLogo ? (
            <span className="inline-flex h-8 items-center justify-center overflow-hidden rounded border border-[#EAEAEA] bg-[#FFFFFF] px-2.5 py-1 dark:border-[#262626]">
              <img
                src={safeLogo}
                alt={name}
                className={
                  ctaName === 'eSewa'
                    ? 'h-9 w-auto max-w-none object-contain'
                    : 'h-5 w-auto object-contain'
                }
              />
            </span>
          ) : (
            <span className="font-display text-sm font-bold text-[#111111] dark:text-[#FAFAFA]">
              {name}
            </span>
          )}
          <span
            className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
              configured
                ? accentClass
                : 'border-[#EAEAEA] bg-[#FFFFFF] text-[#52525B] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A1A1AA]'
            }`}
          >
            {configured ? 'Ready' : 'Setup Pending'}
          </span>
        </div>
        <p className="mt-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
          {subtitle}
        </p>

        {configured && wallet.id ? (
          <div className="mt-3 flex items-center justify-between gap-2 rounded border border-[#EAEAEA] bg-[#FFFFFF] px-2.5 py-2 dark:border-[#262626] dark:bg-[#141414]">
            <span className="truncate font-mono text-xs font-medium text-[#111111] dark:text-[#FAFAFA]">
              {wallet.id}
            </span>
            <button
              type="button"
              onClick={() => onCopyId(wallet.id)}
              aria-label={`Copy ${name} ID`}
              className="shrink-0 text-xs font-semibold text-[#E83330] hover:underline cursor-pointer"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        ) : null}
      </div>

      <button
        type="button"
        onClick={onOpenDetails}
        className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-[#111111] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold whitespace-nowrap text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#FAFAFA] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#111111] cursor-pointer"
      >
        <QrCode className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>
          {safeQr
            ? `Pay ${amountLabel} via ${ctaName}`
            : configured
              ? `View ${ctaName} Details`
              : `Pay with ${ctaName} (${amountLabel})`}
        </span>
      </button>
    </div>
  );
}
