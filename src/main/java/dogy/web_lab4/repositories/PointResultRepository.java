package dogy.web_lab4.repositories;
import dogy.web_lab4.entities.PointResult;
import dogy.web_lab4.entities.User;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PointResultRepository extends JpaRepository<PointResult, Long> {
    List<PointResult> findAllByUserOrderByTimestampDesc(User user);

    @Modifying
    @Transactional
    @Query("DELETE FROM PointResult p WHERE p.user = :user")
    void deleteHistoryByUser(@Param("user") User user);
}
