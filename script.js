// 更新模板描述
        function updateTemplateDescription() {
            const templateType = document.getElementById('template-type').value;
            let description = '';
            
            switch(templateType) {
                case 'feedback':
                    description = '此模板用于向客户请求产品评价。适合在客户收到产品后发送，有助于提高店铺评分。';
                    break;
                case 'remove_feedback':
                    description = '此模板用于联系留下负面评价的客户，尝试解决问题并请求修改评价。';
                    break;
                case 'order_followup':
                    description = '此模板用于在客户下单后跟进，确认收货情况并请求反馈。';
                    break;
            }
            
            document.getElementById('template-description').textContent = description;
        }
        
        // 生成邮件模板
        function generateEmail() {
            // 获取表单值
            const templateType = document.getElementById('template-type').value;
            const country = document.getElementById('country').value;
            const username = document.getElementById('username').value || '【用户名】';
            const productName = document.getElementById('product-name').value || '【产品名称】';
            const orderId = document.getElementById('order-id').value || '【订单号】';
            const shopName = document.getElementById('shop-name').value || '【店铺】';
            const link = document.getElementById('link').value || '【网址】';
            
            
            let emailContent = '';
            
            // 根据模板类型和国家生成邮件内容
            if (country === 'jp') {
                // 日本模板
                switch(templateType) {
                    case 'feedback':
                        emailContent = `${username} 様\n\n`;
                        emailContent += `この度は、${shopName}の商品をご購入いただき、誠にありがとうございます。\n\n`;
                        emailContent += `これからもより楽しく、より一層ご満足いただける商品をお届けするため、皆様方のご意見・コメントをお聞かせください。\n\n`;
                        emailContent += `このメールはご注文いただいた商品が無事にお手元に届いたかどうか確認するためです。\n\n`;
                        emailContent += `商品がお手元に届かない、もしくは商品に問題があった場合はこのメールを直接ご返信してください、弊社は1~2営業日以内で対応させていただきます。\n\n`;
                        emailContent += `もし商品が無事にお手元に届きましたらフィードバック（ご評価）より、お知らせ願えましたら嬉しく思います。\n\n`;
                        
                        emailContent += `ご協力ありがとうございました。\n\n`;
                        emailContent += `今後ともよろしくお願いいたします\n\n`;
                        emailContent += `${shopName}\n`;
                        break;
                    case 'remove_feedback':
                        emailContent = `${username} 様\n\n`;
                        emailContent += `最近、【${shopName}】でご注文いただいた製品に否定的なご意見がありました。ご迷惑をおかけしまして申し訳ございません。心からお詫びいたします。\n\n`;
                        emailContent += `製品の詳細を伝えて来れば、我々は非常に感謝しております。すべての意見は、当社のサービスと製品の品質を向上させることに役に立ちます。もし欠損を補う方法があれば、思い切り教えてください。\n\n`;
                        emailContent += `ご迷惑をおかけしまして申し訳ございませんが、問題を解決するチャンスを与えていただき誠にありがとうございます。\n\n`;
                        emailContent += `敬具、\n`;
                        emailContent += `${shopName}\n`;
                        emailContent += `お客様サービスチームより\n`;
                        break;
                    case 'order_followup':
                        emailContent = `${username} 様\n\n`;
                        emailContent += `この度は 【${shopName}】 をお利用いただき、誠にありがとうございました。\n\n`;
                        emailContent += `お買い上げいただきました商品について、不具合などが発生したことがあるでしょうか？\n\n`;
                        emailContent += `何かご質問がございましたら、ご遠慮なく 弊社までお気軽にお問い合わせください。\n\n`;
                        emailContent += `弊社の製品とサービスを改善するために、是非ご意見、ご感想をお聞かせください。\n\n`;
                        emailContent += `お忙しいところ申し訳ありませんが、ご返事をいただければ、幸いに存じます。ご理解ご協力のほど、何卒よろしくお願いいた します。\n\n`;
                        emailContent += `${shopName}\n`;
                        break;
                }
            } else {
                // 其他国家模板
                switch(templateType) {
                    case 'feedback':
                        emailContent = `Hello ${username},\n\n`;
                        emailContent += `Thank you for your recent purchase of ${productName}. Order ID: ${orderId}\n\n`;
                        emailContent += `It’s highly appreciated if you could take a minute to leave us a product review or a feedback to help us improve our products and service.(just click the link below)\n\n`;
                        emailContent += `${link}\n\n`;
                        emailContent += `Anything makes you unsatisfied, please Contact seller. Our customer service team will reply to you ASAP.\n\n`;
                        emailContent += `We’d love to hear from you! Thanks!\n\n`;
                        emailContent += `Sincerely,\n`;
                        emailContent += `hello\n`;
                        emailContent += `Customer Service Team\n`;
                        break;
                    case 'remove_feedback':
                        emailContent = `Dear ${username},\n\n`;
                        emailContent += `You recently left us a negative feedback regarding your order placed with ${shopName}. We are so sorry for the mistake and any inconvenient caused by it. Please accept our sincere apology.\n\n`;
                        emailContent += `We will be appreciated it very much if you could tell us the details of the product problems.\n\n`;
                        emailContent += `Your advice is important for improving our product quality.\n\n`;
                        emailContent += `In addition, If you have any suggestions to us to make up for this defective purchase, please Contact seller.\n\n`;
                        emailContent += `Sorry for the inconvenience and thank you for giving us the opportunity to rectify the matter.\n\n`;
                        emailContent += `sincerely yours\n`;
                        emailContent += `${shopName}\n`;
                        emailContent += `Customer Service Team\n`;
                        break;
                    case 'order_followup':
                        emailContent = `Hello ${username},\n\n`;
                        emailContent += `I’m from ${shopName} customer service team.\n\n`;
                        emailContent += `Have you received your order for ${productName} (Order ID: ${orderId})? How about your item?\n\n`;
                        emailContent += `We greatly appreciate if you could give us some suggestions to help us improve product and service.\n\n`;
                        emailContent += `Anything makes you unsatisfied, please reply to this email directly. Our customer service team will reply to you ASAP.\n\n`;
                        emailContent += `Thanks for your purchase.\n\n`;
                        emailContent += `Welcome back ${shopName}.\n\n`;
                        emailContent += `Best regards,\n`;
                        emailContent += `${shopName}\n`;
                        emailContent += `Customer Service Team\n`;
                        break;
                }
            }
            
            // 显示生成的邮件内容
            document.getElementById('email-preview').textContent = emailContent;
        }
        
        // 初始化页面
        document.addEventListener('DOMContentLoaded', function() {
            updateTemplateDescription();
            
            // 监听模板类型变化
            document.getElementById('template-type').addEventListener('change', updateTemplateDescription);
        });