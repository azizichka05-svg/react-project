import { Button, Card, Flex } from "antd";
import React from "react";

export default function Products({ buy, del }) {
  return (
    <>
      <Flex
        gap={40}
        style={{
          minHeight: "100vh",
          flexWrap: "wrap",
          justifyContent: "space-around",
          marginTop: "50px",
          padding: "20px",
          background: "#fff0f6",
        }}
      >
        {[
          { img: "https://avatars.mds.yandex.net/i?id=15a89aa9345366c309d661cb04f5885ae417bcfd-5834815-images-thumbs&n=13", price: 4500 },
          { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpUNcD4eoqxYjnDES17rc7cyetFD8rRdzImw&s", price: 5000 },
          { img: "https://avatars.mds.yandex.net/i?id=9e770e0d73edebca7522f846ce90ff483b03b6a2-5246350-images-thumbs&n=13", price: 4800 },
          { img: "https://avatars.mds.yandex.net/i?id=d66180ac4b00d7fa1cb6054e5afe4a217bc6ce74-5221287-images-thumbs&n=13", price: 5200 },
          { img: "https://avatars.mds.yandex.net/i?id=90da27e08f1c63b02568277f80a889fc12d62f5e-4034313-images-thumbs&n=13", price: 6000 },
          { img: "https://avatars.mds.yandex.net/i?id=b09cea7b605b5bfef9e111b38717abd67275f7e1-16431805-images-thumbs&n=133", price: 4700 },
          { img: "https://avatars.mds.yandex.net/i?id=341ce057f0b34badc8e61a313bcda0d4e38fa548-12738984-images-thumbs&n=13", price: 4900 },
          { img: "https://avatars.mds.yandex.net/i?id=42ead5c2e9879c8aaf0196cf6c3f0c072c72c48b-9234089-images-thumbs&n=13", price: 5300 },
          { img: "https://avatars.mds.yandex.net/i?id=2cdedabadcde2be4348d898a75d83a1727b86f59-5244715-images-thumbs&n=13", price: 5600 },
          { img: "https://avatars.mds.yandex.net/i?id=556c4ce05c5026a05a325dc1e3ea17db3b7fdaab-4504218-images-thumbs&n=13", price: 5800 },
          { img: "https://avatars.mds.yandex.net/i?id=2268dd55d2a04ef65ede32d880b4e4a2aca48407-16439051-images-thumbs&n=13", price: 6200 },
          { img: "https://avatars.mds.yandex.net/i?id=6ccfcb1cdafc85339e95305d4f8abf70850c2220-9181946-images-thumbs&n=13", price: 5100 },
        ].map((item, index) => (
          <Card
            key={index}
            hoverable
            style={{
              width: 220,
              height: 400,
              borderRadius: "16px",
              textAlign: "center",
            }}
            cover={
              <img
                src={item.img}
                alt="Роза"
                style={{
                  height: "200px",
                  objectFit: "cover",
                  borderTopLeftRadius: "16px",
                  borderTopRightRadius: "16px",
                }}
              />
            }
          >
            <h3>Роза</h3>
            <p style={{ fontWeight: "bold", color: "#ff4d6d" }}>
              Цена: {item.price} сом
            </p>

            {/* Кнопка Купить */}
            <Button
              type="primary"
              block
              onClick={() => buy(item.price)}
            >
              Купить
            </Button>
            <Button
              type="primary"
              block
              style={{ marginTop: "10px" }}
              onClick={() => del(item.price)}
            >
              Убрать
            </Button>
          </Card>
        ))}
      </Flex>
    </>
  );
}
