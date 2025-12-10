import { useEffect, useState } from 'react';
import * as signalR from '@microsoft/signalr';
import type { DashBoardData, DashboardMessage } from '../type/types';

export function useSignalR(instCd: string) {
    const [message, setMessage] = useState<DashBoardData | null>(null);
    const [connection, setConnection] = useState<signalR.HubConnection | null>(null);

    useEffect(() => {
        const newConnection = new signalR.HubConnectionBuilder()
            .withUrl("http://10.120.14.34:8000/DashboardHub")
            .withAutomaticReconnect()
            .configureLogging(signalR.LogLevel.Information)
            .build();

        setConnection(newConnection);
    }, []);

    useEffect(() => {
        if (connection) {
            connection.start()
                .then(() => {
                    console.log('SignalR Connected!');

                    // 그룹에 가입
                    connection.invoke("JoinGroup", instCd)
                        .then(() => console.log(`Joined group: ${instCd}`))
                        .catch(err => console.error('Error joining group:', err));

                    // 메시지 수신 핸들러
                    connection.on("DashboardUpdate", (data: DashboardMessage) => {
                        const filtererdData:DashBoardData = {
                        weeklyTrend: {
                            todayExamCount: data.examCount,
                            weekAgoExamCount: data.weekAgoExamCount
                        },
                        todayExamAndGrossSummary: {
                            todayGrossImageCount: data.grossImageCount,
                            weekAgoGrossImageCount: data.weekAgoGrossImageCount
                        },
                        scannedSlideProgress: {
                            scannedSlideCount: data.scanedSlideCout,
                            weekAgoScannedSlideCount: data.weekAgoScanedSlideCout
                        },
                        morphometryProgress: {
                            aiResultCount: data.aiResultCout,
                            weekAgoAiResultCout: data.weekAgoAiResultCout
                        },
                        readingProgress: {
                            readingWaitingCount: data.readingWaitCount,
                            readingTotalCount: data.readingAllCount
                        },
                        readingProgress2: {
                            readingCompletedCount: data.readingCompletedCount,
                            readingTotalCount: data.readingAllCount
                        },
                        processStatusSummary: {
                            previousDayBlockCount: data.previousDayBlockCount,
                            embeddingCount: data.embeddingCount,
                            sectioningCount: data.sectioningCount,
                            scannedSlideCount: data.scanedSlideCout
                        },
                        todayExamAndGross: {
                            todayExamCount: data.examCount,
                            todayGrossImageCount: data.grossImageCount
                        },
                        weeklyBlockSummary: {
                            weeklyBlockCounts: data.weeklyBlockCounts ?? []
                        },
                        cytoImmunMoleProgress: {
                            cytologyCount: data.cytologyCount,
                            immunohistochemistryCount: data.immunoCount,
                            molecularTestCount: data.molecularCount
                        }
                    };
                    setMessage(filtererdData);
                    });
                })
                .catch(err => console.error('SignalR Connection Error:', err));
        }

        return () => {
            if (connection && connection.state === signalR.HubConnectionState.Connected) {
                // 그룹에서 나가기
                connection.invoke("LeaveGroup", instCd)
                    .then(() => console.log(`Left group: ${instCd}`))
                    .catch(err => console.error('Error leaving group:', err));

                connection.stop();
            }
        };
    }, [connection, instCd]);

    return message;
}
