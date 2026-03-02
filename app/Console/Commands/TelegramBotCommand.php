<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;

class TelegramBotCommand extends Command
{
    protected $signature = 'telegram:bot';
    protected $description = 'Run Telegram bot to handle /start command';

    public function handle()
    {
        $botToken = config('services.telegram.bot_token');
        $apiUrl = "https://api.telegram.org/bot{$botToken}";
        $offset = 0;

        $this->info('Telegram bot started. Press Ctrl+C to stop.');

        while (true) {
            try {
                $response = Http::get("{$apiUrl}/getUpdates", [
                    'offset' => $offset,
                    'timeout' => 30,
                ]);

                $updates = $response->json()['result'] ?? [];

                foreach ($updates as $update) {
                    $offset = $update['update_id'] + 1;

                    if (isset($update['message']['text'])) {
                        $chatId = $update['message']['chat']['id'];
                        $text = $update['message']['text'];
                        $firstName = $update['message']['from']['first_name'] ?? 'Пользователь';

                        if ($text === '/start') {
                            $message = "👋 Привет, {$firstName}!\n\n";
                            $message .= "Ваш Chat ID для получения уведомлений:\n";
                            $message .= "<code>{$chatId}</code>\n\n";
                            $message .= "Скопируйте этот ID и укажите его при оформлении заказа на сайте СтройМаркет, чтобы получать уведомления о статусе заказа.";

                            Http::post("{$apiUrl}/sendMessage", [
                                'chat_id' => $chatId,
                                'text' => $message,
                                'parse_mode' => 'HTML',
                            ]);

                            $this->info("Sent Chat ID to user: {$chatId}");
                        }
                    }
                }

                usleep(100000); // 0.1 second
            } catch (\Exception $e) {
                $this->error("Error: {$e->getMessage()}");
                sleep(5);
            }
        }
    }
}
